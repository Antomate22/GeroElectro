import { useState } from 'react';

export default function ProductCard({ product, expanded, onToggleExpand, compact = false }) {
  const { name, description, imageUrl, price, oldPrice, category } = product;

  const numPrice = Number(price);
  const numOld = Number(oldPrice);
  const discountAmount = oldPrice && numOld > numPrice
    ? numOld - numPrice
    : null;

  const waText = encodeURIComponent(
    `Hola Gero Electro! Me interesa: *${name}* a $${numPrice.toLocaleString('es-AR')}. ¿Está disponible?`
  );

  const containerClass = compact
    ? 'bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-300'
    : 'bg-white rounded-2xl shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300';

  const imageHeightClass = compact ? 'relative h-40' : 'relative h-48';
  const contentPadding = compact ? 'p-3 flex flex-col flex-1' : 'p-4 flex flex-col flex-1';
  const descriptionClass = compact ? 'text-gray-500 text-xs mb-2 flex-1' : 'text-gray-500 text-sm mb-3 flex-1';
  const priceClass = compact ? 'text-2xl font-black mb-3' : 'text-3xl font-black mb-4';
  const buttonClass = compact
    ? 'block w-full text-center py-2 rounded-xl font-bold text-white text-xs'
    : 'block w-full text-center py-3 rounded-xl font-bold text-white text-sm';

  return (
    <div className={containerClass}>
      {/* Imagen */}
      <div className={`${imageHeightClass} bg-gray-100 overflow-hidden`}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl">📦</div>
        )}
        {discountAmount && (
          <div
            className="absolute top-3 left-3 px-3 py-1 rounded-full text-white font-black text-sm"
            style={{ background: '#E3000F' }}
          >
            Ahorra ${discountAmount.toLocaleString('es-AR')}
          </div>
        )}
        {category && (
          <div
            className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold text-white"
            style={{ background: '#003DA5' }}
          >
            {category.name}
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className={contentPadding}>
        <h3
          className={`font-black uppercase mb-1 leading-tight ${compact ? 'text-lg' : 'text-xl'}`}
          style={{ fontFamily: "'Barlow Condensed', sans-serif", color: '#003DA5' }}
        >
          {name}
        </h3>
        {description && (
          <div className={descriptionClass}>
            <p className={expanded ? '' : 'line-clamp-2'}>{description}</p>
            {description.length > 100 && (
              <button
                onClick={onToggleExpand}
                className="text-blue-500 hover:text-blue-700 text-xs font-semibold mt-1"
              >
                {expanded ? 'Ver menos' : 'Ver más'}
              </button>
            )}
          </div>
        )}

        <div className="mt-auto">
          {oldPrice && numOld > numPrice && (
            <p className="text-gray-400 line-through text-xs">
              ${numOld.toLocaleString('es-AR')}
            </p>
          )}
          <p className={priceClass} style={{ color: '#E3000F' }}>
            ${numPrice.toLocaleString('es-AR')}
          </p>

          <a
            href={`https://wa.me/5491159756784?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass}
            style={{ background: '#25D366' }}
          >
            💬 Consultar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
