import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Button, Card, Spinner } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { add } from "../store/cartSlice";
import { getProducts } from "../store/productSlice";

function Product() {
  const dispatch = useDispatch();
  const { data: products, status } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  if (status === "loading") {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" variant="primary" />
        <span className="ms-2">Loading Products...</span>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="text-center text-danger mt-5">
        <h4>⚠ Something went wrong while fetching products.</h4>
      </div>
    );
  }

  const addToCart = (product) => {
    dispatch(add(product));
  };

  const cards = products.map((product) => (
    <div key={product.id} className="col-md-3 col-sm-6 mb-4">
      <Card
        className="h-100 shadow-sm border-0 product-card"
        style={{ transition: "transform 0.2s" }}
      >
        <div className="text-center p-3">
          <Card.Img
            variant="top"
            src={product.image}
            style={{ width: "120px", height: "150px", objectFit: "contain" }}
          />
        </div>
        <Card.Body className="d-flex flex-column">
          <Card.Title className="fs-6 text-truncate" title={product.title}>
            {product.title}
          </Card.Title>
          <Card.Text className="fw-bold text-primary mb-2">
            ₹{product.price}
          </Card.Text>
          <Card.Text className="text-muted small flex-grow-1">
            {product.description.substring(0, 60)}...
          </Card.Text>
          <Button
            variant="primary"
            className="mt-auto w-100"
            onClick={() => addToCart(product)}
          >
            🛒 Add to Cart
          </Button>
        </Card.Body>
      </Card>
    </div>
  ));

  return (
    <div className="container py-4">
      <h1 className="mb-4 text-center fw-bold">🛍 Product Dashboard</h1>
      <div className="row">{cards}</div>
    </div>
  );
}

export default Product;
