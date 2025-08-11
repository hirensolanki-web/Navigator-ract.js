import axios from 'axios';
import React, { useState } from 'react';
import { Form, Button, Container, Card } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const Addproducts = () => {
  const initialState = {
    image: "",
    price: "",
    description: ""
  };

  const [data, setData] = useState(initialState);

  function handleSubmit(e) {
    e.preventDefault();

    axios.post('http://localhost:3000/product', data)
      .then((res) => {
        alert("✅ Product Added Successfully!");
        console.log(res);
        setData(initialState);
      })
      .catch((error) => console.log(error));
  }

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <Container>
        <Card className="p-4 shadow-sm">
          <h1 className="text-center mb-4">Add New Product</h1>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formBasicImage">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                type="text"
                name="image"
                value={data.image}
                onChange={handleChange}
                placeholder="Enter product image URL"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPrice">
              <Form.Label>Price</Form.Label>
              <Form.Control
                type="number"
                name="price"
                value={data.price}
                onChange={handleChange}
                placeholder="Enter price"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicDescription">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={data.description}
                onChange={handleChange}
                placeholder="Enter product description"
                required
              />
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100">
              Add Product
            </Button>
          </Form>
        </Card>
      </Container>
    </div>
  );
};

export default Addproducts;