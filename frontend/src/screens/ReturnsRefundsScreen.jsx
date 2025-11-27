import { Container, Row, Col, Card, Accordion } from 'react-bootstrap';
import { FaUndoAlt, FaMoneyBillWave, FaClock, FaShieldAlt, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import Meta from '../components/Meta';

const ReturnsRefundsScreen = () => {
  const returnTimeframes = [
    { category: 'Engine Parts', days: '15 Days', condition: 'Unused, original packaging' },
    { category: 'Electrical Components', days: '7 Days', condition: 'Unopened, with warranty seal' },
    { category: 'Body Parts', days: '30 Days', condition: 'Undamaged, with all accessories' },
    { category: 'Consumables (Oil, Filters)', days: '3 Days', condition: 'Unopened, not started' }
  ];

  const faqData = [
    {
      question: 'How do I initiate a return?',
      answer: 'You can initiate a return by logging into your account, going to "My Orders", and clicking the "Return" button next to the eligible item. You can also contact our customer service team at +91 98765 43210 or email support@sparepartspro.com.'
    },
    {
      question: 'When will I receive my refund?',
      answer: 'Refunds are processed within 5-7 business days after we receive and inspect the returned item. The amount will be credited back to your original payment method. For cash on delivery orders, we will process a bank transfer.'
    },
    {
      question: 'Do I need to pay for return shipping?',
      answer: 'Return shipping is free if the item is defective or if we sent the wrong part. For other returns (change of mind, wrong part ordered by customer), return shipping charges will be deducted from your refund.'
    },
    {
      question: 'Can I exchange an item instead of returning it?',
      answer: 'Yes, we offer exchanges for the same product in different specifications or for a different product of equal or higher value. The exchange process follows the same timeline as returns.'
    },
    {
      question: 'What if I received a damaged or defective item?',
      answer: 'If you received a damaged or defective item, please contact us within 24 hours with photos of the damage. We will arrange immediate replacement or full refund, including return shipping costs.'
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)'
    }}>
      <Meta title="Returns & Refunds Policy - SpareParts Pro" />
      
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '4rem 0',
        marginBottom: '3rem'
      }}>
        <Container>
          <Row className="text-center">
            <Col>
              <FaUndoAlt style={{ fontSize: '4rem', marginBottom: '1rem' }} />
              <h1 style={{
                fontSize: '3.5rem',
                fontWeight: '900',
                marginBottom: '1rem',
                textShadow: '0 4px 8px rgba(0,0,0,0.3)'
              }}>
                Returns & Refunds
              </h1>
              <p style={{
                fontSize: '1.3rem',
                opacity: 0.9,
                maxWidth: '700px',
                margin: '0 auto'
              }}>
                Easy returns and fast refunds. Your satisfaction is our priority.
              </p>
            </Col>
          </Row>
        </Container>
      </div>

      <Container>
        {/* Policy Overview */}
        <Row className="mb-5">
          {[
            {
              icon: FaClock,
              title: 'Easy Returns',
              description: 'Up to 30 days return window for most items with hassle-free process.',
              gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            },
            {
              icon: FaMoneyBillWave,
              title: 'Quick Refunds',
              description: 'Fast refund processing within 5-7 business days to your original payment method.',
              gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
            },
            {
              icon: FaShieldAlt,
              title: 'Quality Guarantee',
              description: 'Full refund or replacement for defective items with no questions asked.',
              gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
            }
          ].map((feature, index) => (
            <Col md={4} key={index} className="mb-4">
              <Card style={{
                border: 'none',
                borderRadius: '20px',
                padding: '2rem',
                textAlign: 'center',
                background: 'white',
                boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
                height: '100%',
                transition: 'all 0.3s ease'
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: feature.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  color: 'white'
                }}>
                  <feature.icon style={{ fontSize: '2rem' }} />
                </div>
                <h4 style={{
                  fontWeight: '700',
                  marginBottom: '1rem',
                  color: '#1f2937'
                }}>
                  {feature.title}
                </h4>
                <p style={{
                  color: '#6b7280',
                  lineHeight: '1.6',
                  margin: 0
                }}>
                  {feature.description}
                </p>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Return Timeframes */}
        <Row className="mb-5">
          <Col>
            <Card style={{
              border: 'none',
              borderRadius: '20px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              overflow: 'hidden'
            }}>
              <Card.Header style={{
                background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
                color: 'white',
                padding: '2rem',
                border: 'none'
              }}>
                <h3 style={{
                  fontSize: '2rem',
                  fontWeight: '700',
                  margin: 0,
                  textAlign: 'center'
                }}>
                  Return Timeframes by Category
                </h3>
              </Card.Header>
              <Card.Body style={{ padding: '2rem' }}>
                <Row>
                  {returnTimeframes.map((item, index) => (
                    <Col md={6} key={index} className="mb-3">
                      <div style={{
                        padding: '1.5rem',
                        borderRadius: '15px',
                        background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                        border: '1px solid #e2e8f0',
                        height: '100%'
                      }}>
                        <h5 style={{
                          fontWeight: '700',
                          marginBottom: '0.75rem',
                          color: '#1f2937'
                        }}>
                          {item.category}
                        </h5>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '0.5rem'
                        }}>
                          <span style={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '12px',
                            fontSize: '0.9rem',
                            fontWeight: '600'
                          }}>
                            {item.days}
                          </span>
                        </div>
                        <p style={{
                          color: '#6b7280',
                          fontSize: '0.9rem',
                          margin: 0,
                          lineHeight: '1.5'
                        }}>
                          {item.condition}
                        </p>
                      </div>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Return Process */}
        <Row className="mb-5">
          <Col>
            <Card style={{
              border: 'none',
              borderRadius: '20px',
              boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
              padding: '2rem'
            }}>
              <h3 style={{
                fontWeight: '700',
                marginBottom: '2rem',
                color: '#1f2937',
                textAlign: 'center'
              }}>
                Return Process - Simple 4 Steps
              </h3>
              <Row>
                {[
                  {
                    step: '1',
                    title: 'Initiate Return',
                    description: 'Contact us or use your account dashboard to start the return process.',
                    icon: '📞'
                  },
                  {
                    step: '2',
                    title: 'Pack the Item',
                    description: 'Pack the item in its original packaging with all accessories and documentation.',
                    icon: '📦'
                  },
                  {
                    step: '3',
                    title: 'Schedule Pickup',
                    description: 'We arrange free pickup or you can drop off at our nearest center.',
                    icon: '🚚'
                  },
                  {
                    step: '4',
                    title: 'Get Refund',
                    description: 'Receive your refund within 5-7 business days after quality check.',
                    icon: '💰'
                  }
                ].map((process, index) => (
                  <Col md={3} key={index} className="mb-4">
                    <div style={{
                      textAlign: 'center',
                      padding: '1.5rem',
                      borderRadius: '15px',
                      background: 'white',
                      border: '2px solid #f3f4f6',
                      height: '100%',
                      position: 'relative'
                    }}>
                      <div style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1rem',
                        fontSize: '1.5rem',
                        fontWeight: '700'
                      }}>
                        {process.step}
                      </div>
                      <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                        {process.icon}
                      </div>
                      <h5 style={{
                        fontWeight: '700',
                        marginBottom: '1rem',
                        color: '#1f2937'
                      }}>
                        {process.title}
                      </h5>
                      <p style={{
                        color: '#6b7280',
                        fontSize: '0.9rem',
                        lineHeight: '1.5',
                        margin: 0
                      }}>
                        {process.description}
                      </p>
                    </div>
                  </Col>
                ))}
              </Row>
            </Card>
          </Col>
        </Row>

        {/* FAQ Section */}
        <Row>
          <Col>
            <Card style={{
              border: 'none',
              borderRadius: '20px',
              boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
              padding: '2rem'
            }}>
              <h3 style={{
                fontWeight: '700',
                marginBottom: '2rem',
                color: '#1f2937',
                textAlign: 'center'
              }}>
                Frequently Asked Questions
              </h3>
              <Accordion>
                {faqData.map((faq, index) => (
                  <Accordion.Item key={index} eventKey={index.toString()} style={{
                    border: 'none',
                    borderRadius: '12px',
                    marginBottom: '1rem',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                  }}>
                    <Accordion.Header style={{
                      borderRadius: '12px',
                      fontWeight: '600',
                      fontSize: '1.1rem',
                      color: '#1f2937'
                    }}>
                      {faq.question}
                    </Accordion.Header>
                    <Accordion.Body style={{
                      color: '#4b5563',
                      lineHeight: '1.7',
                      fontSize: '1rem'
                    }}>
                      {faq.answer}
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ReturnsRefundsScreen;