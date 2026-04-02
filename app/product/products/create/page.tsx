"use client";
import { useState } from "react";

export default function CreateProduct() {
  const [name, setName] = useState("");

  const handleSubmit = (e: any) => {
    e.preventDefault();
    alert("Product Created: " + name);
  };

  return (
    <div>
      <h1>Create Product</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Name"
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Create</button>
      </form>
    </div>
  );
}