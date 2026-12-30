import React from 'react';

// Photographs in the margin, above any notes. On a narrow screen they join the column.
const Photographs = ({ photos = [] }) =>
  photos.length > 0 ? (
    <div className="photographs">
      {photos.map((photo) => (
        <figure key={photo.src} className="photograph">
          <img src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" />
          <figcaption>{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  ) : null;

export default Photographs;
