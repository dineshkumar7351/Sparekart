import asyncHandler from '../middleware/asyncHandler.js';
import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';
import { calcPrices } from '../utils/calcPrices.js';
import { createRazorpayOrder as createRazorpayOrderUtil, verifyRazorpayPayment, fetchPaymentDetails } from '../utils/razorpay.js';

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = asyncHandler(async (req, res) => {
  try {
    console.log('Creating order - User:', req.user?._id);
    console.log('Request body:', JSON.stringify(req.body, null, 2));
    
    const { orderItems, shippingAddress, paymentMethod } = req.body;

    if (!orderItems || orderItems.length === 0) {
      res.status(400);
      throw new Error('No order items');
    }

    console.log('Order items to process:', orderItems.length);

    // get the ordered items from our database
    const productIds = orderItems.map((x) => x._id || x.product);
    console.log('Looking for products:', productIds);
    
    const itemsFromDB = await Product.find({
      _id: { $in: productIds },
    });
    
    console.log('Found products in DB:', itemsFromDB.length);

    // map over the order items and use the price from our items from database
    const dbOrderItems = orderItems.map((itemFromClient) => {
      const productId = itemFromClient._id || itemFromClient.product;
      const matchingItemFromDB = itemsFromDB.find(
        (itemFromDB) => itemFromDB._id.toString() === productId
      );
      
      if (!matchingItemFromDB) {
        console.error('Product not found:', productId);
        res.status(404);
        throw new Error(`Product not found: ${productId}`);
      }
      
      console.log('Mapping item:', itemFromClient.name);
      
      return {
        name: itemFromClient.name,
        qty: itemFromClient.qty,
        image: itemFromClient.image,
        price: matchingItemFromDB.price,
        product: productId,
      };
    });

    console.log('Calculating prices...');
    // calculate prices
    const { itemsPrice, taxPrice, shippingPrice, totalPrice } =
      calcPrices(dbOrderItems);

    console.log('Creating order object...');
    const order = new Order({
      orderItems: dbOrderItems,
      user: req.user._id,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    });

    console.log('Saving order...');
    const createdOrder = await order.save();
    console.log('Order created successfully:', createdOrder._id);

    res.status(201).json(createdOrder);
  } catch (error) {
    console.error('Error in addOrderItems:', error.message);
    console.error('Error stack:', error.stack);
    throw error;
  }
});

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate(
    'user',
    'name email'
  );

  if (order) {
    res.json(order);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
// @access  Private
const updateOrderToPaid = asyncHandler(async (req, res) => {
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

  // Check if this is an admin manual update
  const isAdminUpdate = razorpayPaymentId && razorpayPaymentId.startsWith('admin_payment_');

  if (!isAdminUpdate) {
    // Verify Razorpay payment signature for real payments
    const isValidSignature = verifyRazorpayPayment(
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature
    );

    if (!isValidSignature) {
      res.status(400);
      throw new Error('Invalid payment signature');
    }

    // Fetch payment details from Razorpay for real payments
    const paymentDetails = await fetchPaymentDetails(razorpayPaymentId);

    if (paymentDetails.status !== 'captured') {
      res.status(400);
      throw new Error('Payment not captured');
    }

    const order = await Order.findById(req.params.id);

    if (order) {
      // Verify the amount (convert from paise to rupees) for real payments
      const paidAmount = paymentDetails.amount / 100;
      const orderAmount = parseFloat(order.totalPrice);
      
      if (Math.abs(paidAmount - orderAmount) > 0.01) {
        res.status(400);
        throw new Error('Payment amount mismatch');
      }

      order.isPaid = true;
      order.paidAt = Date.now();
      order.paymentResult = {
        id: razorpayPaymentId,
        status: paymentDetails.status,
        update_time: paymentDetails.created_at,
        payer: paymentDetails.email || 'customer@proshop.com',
      };

      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404);
      throw new Error('Order not found');
    }
  } else {
    // Handle admin manual payment update
    const order = await Order.findById(req.params.id);

    if (order) {
      order.isPaid = true;
      order.paidAt = Date.now();
      order.paymentResult = {
        id: razorpayPaymentId,
        status: 'captured',
        update_time: new Date().toISOString(),
        payer: { email_address: 'admin@proshop.com' },
        payment_method: req.body.details?.payment_method || 'Admin Update'
      };

      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404);
      throw new Error('Order not found');
    }
  }
});

// @desc    Create Razorpay order
// @route   POST /api/orders/:id/razorpay
// @access  Private
const createRazorpayOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    try {
      const razorpayOrder = await createRazorpayOrderUtil(order.totalPrice);
      res.json({
        orderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        keyId: process.env.RAZORPAY_KEY_ID,
      });
    } catch (error) {
      res.status(500);
      throw new Error(`Failed to create Razorpay order: ${error.message}`);
    }
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    Update order to delivered
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
const updateOrderToDelivered = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isDelivered = true;
    order.deliveredAt = Date.now();

    const updatedOrder = await order.save();

    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user', 'id name');
  res.json(orders);
});

export {
  addOrderItems,
  getMyOrders,
  getOrderById,
  updateOrderToPaid,
  createRazorpayOrder,
  updateOrderToDelivered,
  getOrders,
};
