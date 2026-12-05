import React from "react";
import "./CookieItem.css";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Badge from 'react-bootstrap/Badge';

export default function CookieItem({cookies, upvotes, onUpvote}) {
  return (
    // <div className="cookie-container">
    <div>
    <Container fluid>
      <Row xs={1} sm={2} md={3} className="g-4">
        {cookies.map((object, index) => (
          <Col key={index} className="cookie-col">
          <Card className="card-height cookie-card">
            {object.imagePath ? (
              <Card.Img variant="top" src={object.imagePath} className="cookie-card-img" alt={object.name}/>
            ) : (
              <div className="cookie-card-img cookie-image-placeholder" role="img" aria-label={`${object.name} image coming soon`}>
                Image coming soon
              </div>
            )}
            <Card.Body>
                <Card.Title className="h6">{object.name}</Card.Title>
                <Card.Text>
                {object.allergies && object.allergies.length > 0 && (
                      <p className="allergies">Allergies: {object.allergies.join(", ")}</p>
                    )}
                </Card.Text>
                <h6>
                  {object.year.map((year, yearIndex) => (
                    <Badge key={yearIndex} bg="light" text="dark" className="me-1">
                      {year === 2025 && object.year.length === 1 ? 'New' : year}
                    </Badge>
                  ))}
                </h6>
                <Button className="recipe" variant="dark" href={object.link} target="_blank" disabled={!object.link}>Recipe</Button>
            </Card.Body>
        </Card>
        </Col>
        ))}

        </Row>
        </Container>
    </div>
  );
}