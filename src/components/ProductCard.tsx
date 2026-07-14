import Image from 'next/image';
import React from 'react';

interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  imageSrc: string;
}

export default function ProductCard({ name, description, price, imageSrc }: ProductCardProps) {
  return (
    <div className="product-card">
      <div className="product-card-image-wrapper" style={{ overflow: 'hidden', borderRadius: '10px' }}>
        <Image 
          src={imageSrc} 
          alt={`Imagen de ${name}`} 
          width={400} 
          height={300} 
          className="product-card-image"
        />
      </div>
      <h3 style={{ marginTop: '1.5rem' }}>{name}</h3>
      <p>{description}</p>
      <div className="product-price">{price}</div>
      <button className="btn-secondary">Añadir al Carrito</button>
    </div>
  );
}
