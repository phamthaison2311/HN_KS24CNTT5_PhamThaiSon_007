import React from 'react'
import Dropdown from "react-bootstrap/Dropdown";
export default function drop() {
  return (
    <div>
      <Dropdown>
            <Dropdown.Toggle id="dropdown-basic">
              Tất cả bài viết
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
              <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
              <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
    </div>
  )
}
