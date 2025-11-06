import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button} from "react-bootstrap";
import ActivityTypeTable from "../components/ActivityTypeTable";
import ActivityTypeModal from "../components/ActivityTypeModal";
import axios from "axios";

const ActivityType = () => {
  const [show, setShow] = useState(false);
  const [ListOfActivityType, setListOfActivityType] = useState([]);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  useEffect(() => {
     axios.get("http://localhost:3005/api/ActivityType").then((responce)=>{
      console.log(responce)
      setListOfActivityType(responce.data)
     })
  }, []);
  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item href="#">ActivityType</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-1">
        <h1>List of ActivityType</h1>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-1">
            <Button variant="success" onClick={handleShow}>
              Select ActivityType
            </Button>
          </div>
        
        </Col>
      </Row>
      <ActivityTypeModal show={show} handleClose={handleClose}/>
      <ActivityTypeTable data ={ListOfActivityType}/>
      </div>
      
  );
};

export default ActivityType;
