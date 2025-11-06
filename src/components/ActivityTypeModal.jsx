import React from 'react'
import Button from "react-bootstrap/Button";
import  Modal from "react-bootstrap/Modal";

const ActivityType = ({show, handleClose}) => {
    return (
      <div> 
       <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
            <Modal.Body>Ctrl + your dreams.</Modal.Body>
            <Modal.Footer>
                <Button variant='secondary'onClick={handleClose}>
                    Close
                </Button>
                <Button variant="primary" onClick={handleClose}>
                    Save Changes0
                </Button>
            </Modal.Footer>
        </Modal>
        </div>
    )
}
export default ActivityType;