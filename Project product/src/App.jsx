
import './App.css'

import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import Allroutes from './Allroutes/Allroutes';


function App() {
  

  return (
    <>
     <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#"><h3>My Store</h3></Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{maxHeight: '100px'}}
            navbarScroll
          >
            <Nav.Link  as={Link} to="/home">Home</Nav.Link>
            <Nav.Link as={Link} to="/product"> Product</Nav.Link>
            <Nav.Link as={Link} to="/addproduct">add Product</Nav.Link>
          </Nav>
          <Form className="d-flex">
              <Button variant="outline-success">login</Button>
            <Button variant="outline-success">logout</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>

 <Allroutes/>
   
    </>
  )
}

export default App
