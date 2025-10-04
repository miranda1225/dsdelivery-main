import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#1976d2", color: "white" 
}}>
      <Link to="/" style={{ margin: "0 10px", color: "white" 
}}>首页</Link>
      <Link to="/products" style={{ margin: "0 10px", color: "white" 
}}>商品</Link>
      <Link to="/orders" style={{ margin: "0 10px", color: "white" 
}}>订单</Link>
    </nav>
  );
}


