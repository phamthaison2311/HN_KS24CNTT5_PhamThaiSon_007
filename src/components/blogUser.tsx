import React, {useState, type ChangeEvent} from "react";
import Drop from './drop'
import Button from "react-bootstrap/Button";

export default function blogUser() {
  const [blog, setBlog] = useState('');
  const [show, setShow] = useState('none');

  return (
    <div className="flex-col p-7">
      <div className="flex pl-8 gap-4">
        <p className="w-[100px] h-[100px] p-4 outline outline-offset-2 ... rounded-3">
          <span>0</span>
          <br></br>
          <span>Bài viết</span>
        </p>
        <p className="w-[100px] h-[100px] p-4 outline outline-offset-2 ... rounded-3">
          <span>0</span>
          <br></br>
          <span>Lượt thích</span>
        </p>
      </div>
      <div className="flex-col p-4 outline outline-offset-2 ... w-[300px] h-[150px] content-center">
        <div className="flex justify-content-center">
          <p className="p-2">Lọc theo:</p>
          <Drop />
        </div>
        <div className="pl-9">
          <Button
            variant="success"
            onClick={(e) => {
              // setShow(e.target.) = 'block'
            }}
          >
            Thêm bài viết mới
          </Button>
        </div>
      </div>
      
    </div>
  );
}
