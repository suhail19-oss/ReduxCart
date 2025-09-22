import { useDispatch, useSelector } from "react-redux";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { remove } from "../store/cartSlice";

function Cart() {
  const products = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const removeFromCart = (id) => {
    dispatch(remove(id));
  };

  if (products.length === 0) {
    return (
      <Container className="text-center mt-5">
        <h3>Your cart is empty 🛒</h3>
        <p>Add some products to get started!</p>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h2 className="mb-4 text-center fw-bold">🛒 My Cart</h2>
      <Row className="g-4">
        {products.map((product) => (
          <Col key={product.id} md={3} sm={6}>
            <Card
              className="h-100 shadow-sm border-0 cart-card"
              style={{ transition: "transform 0.2s" }}
            >
              <div className="text-center p-3">
                <Card.Img
                  variant="top"
                  src={product.image}
                  style={{
                    width: "120px",
                    height: "150px",
                    objectFit: "contain",
                  }}
                />
              </div>
              <Card.Body className="d-flex flex-column">
                <Card.Title
                  className="fs-6 text-truncate"
                  title={product.title}
                >
                  {product.title}
                </Card.Title>
                <Card.Text className="fw-bold text-primary mb-2">
                  ₹{product.price}
                </Card.Text>
                <Button
                  variant="danger"
                  className="mt-auto w-100"
                  onClick={() => removeFromCart(product.id)}
                >
                  Remove
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Cart;
