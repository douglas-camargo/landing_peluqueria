import ProductCard from '@/components/ProductCard';
import Image from 'next/image';

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section id="inicio" className="hero">
        <div className="hero-bg"></div>
        <div className="container hero-content">
          <div className="hero-text">
            <h1>El arte de un <span>cabello perfecto</span></h1>
            <p>Descubre herramientas de estilismo profesionales diseñadas para proteger tu cabello mientras logras resultados de salón en casa.</p>
            <a href="#productos" className="btn-primary">Ver Colección</a>
          </div>
          <div className="hero-image">
            <Image 
              src="/hair_dryer.png" 
              alt="Secador Profesional Premium" 
              width={600} 
              height={600}
              priority
            />
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="productos" className="products">
        <div className="container">
          <h2 className="section-title">Colección Premium</h2>
          <div className="products-grid">
            <ProductCard 
              name="Secador Ion-Pro X"
              description="Secado ultra-rápido con tecnología iónica que elimina el encrespamiento y aporta brillo extremo."
              price="189,00 €"
              imageSrc="/hair_dryer.png"
            />
            <ProductCard 
              name="Plancha Gold Ceramic"
              description="Placas flotantes de cerámica con infusión de oro para un deslizamiento perfecto y protección térmica."
              price="145,00 €"
              imageSrc="/flat_iron.png"
            />
            <ProductCard 
              name="Rizador Titanium Wave"
              description="Crea ondas duraderas con tecnología de titanio que distribuye el calor de forma uniforme."
              price="129,00 €"
              imageSrc="/curling_iron.png"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="beneficios" className="features">
        <div className="container">
          <h2 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '4rem' }}>¿Por qué elegir Lumière?</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">✦</div>
              <h4>Tecnología Avanzada</h4>
              <p>Micro-sensores que regulan la temperatura 50 veces por segundo para prevenir el daño por calor extremo.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">✧</div>
              <h4>Resultados de Salón</h4>
              <p>Potencia profesional y diseños ergonómicos utilizados por los mejores estilistas del mundo.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">★</div>
              <h4>Garantía Extendida</h4>
              <p>Confiamos tanto en nuestra calidad que ofrecemos 3 años de garantía en todas nuestras herramientas.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
