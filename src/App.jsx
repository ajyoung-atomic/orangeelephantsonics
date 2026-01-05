import React from 'react';
import './App.css';

function App() {
  const titleTop = "ORANGE";
  const titleRight = "ELEPHANT";
  //const message = "a much longer phrase containing the word elephant other e-words like excellent and egregious and extended";
  const message = "\"Sounds good like you know it should\" -- D.A.   45 Revolutions per minute";

  return (
    <div className="orange-frame" 
        style={{ "--title-top-length": titleTop.length, "--title-right-length": titleRight.length }}>
      {titleTop.split("").reverse().map((letter, j) => (
        <span 
          key={j} 
          className="title-top" 
          style={{ "--j": j }}
        >
          {letter}
        </span>
      ))}
      {titleRight.split("").map((letter, k) => (
        <span 
          key={k} 
          className="title-right" 
          style={{ "--k": k, "--kerning-factor": k/titleRight.length }}
        >
          {letter}
        </span>
      ))}
      <div className="black-border" style={{ "--message-length": message.length }}>
        {message.split("").reverse().map((letter, i) => (
          <span 
            key={i} 
            className="message-scroll" 
            style={{ "--i": i }}
          >
            {letter}
          </span>
        ))}
        <div className="main-canvas">
          <main className="main-content">
            <video
              className="main-item"
              autoPlay
              muted /* how to get autoplay and controls to enable sound? */
              controls
              loop
              playsInline
            >
              <source src="/GeneralOnTheStreet.mov" type="video/quicktime" />
              <source src="/GeneralOnTheStreet.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <section className="scroll-item text-grid-section">
              <div className="column">
                <h3>Elephant Directory</h3>
                <ul>
                  <li><strong>Available Records: </strong>4 U Can&#8217;t Ignore (General Surprise 01)</li>
                  <li><strong>Coming Records: </strong>4 More To Adore (General Surprise 02), Currently Untitled (Global Vision 01)</li>
                  <li><strong>Where to Buy Records:</strong> Atlantis Records Hackney (LDN), Eldica Records (LDN), Tome Records (LDN),<em> NYC and AMS Record Stores coming soon</em></li>
                  <li><strong>Services Offered:</strong> Mixing/Mastering/Recording for the people of the Spui</li>
                  <li><strong>Further Inquiries/Comments/Concerns</strong>: OrangeElephantSonics@gmail.com</li>
                </ul>
              </div>
              <div className="column">
                <h3>Olifantengids</h3>
                <ul>
                  <li><strong>Beschikbare Platen: </strong>4 U Can&#8217;t Ignore (General Surprise 01)</li>
                  <li><strong>Komende Platen: </strong>4 More To Adore (General Surprise 02), Currently Untitled (Global Vision 01)</li>
                  <li><strong>Waar Je Kunt Platen Kopen:</strong> Atlantis Records Hackney (LDN), Eldica Records (LDN), Tome Records (LDN),<em> NYC en AMS Platenwinkels Binnenkort Beschikbaar</em></li>
                  <li><strong>Aangeboden diensten:</strong> Mixen/Masteren/Opnemen voor de mensen van het Spui</li>
                  <li><strong>Verdere Vragen/Opmerkingen/Zorgen</strong>: OrangeElephantSonics@gmail.com</li>
                </ul>
              </div>
              <div className="column">
                <h3>Annuaire Des Éléphants</h3>
                <ul>
                  <li><strong>Records Disponible: </strong>4 U Can&#8217;t Ignore (General Surprise 01)</li>
                  <li><strong>Records à Venir: </strong>4 More To Adore (General Surprise 02), Currently Untitled (Global Vision 01)</li>
                  <li><strong>Où Acheter Des Disques:</strong> Atlantis Records Hackney (LDN), Eldica Records (LDN), Tome Records (LDN), <em>Les Magasins de Disques NYC et AMS Seront Bientôt Disponibles</em></li>
                  <li><strong>Services Offerts:</strong> Mixage/Mastering/Enregistrement pour les gens du Spui</li>
                  <li><strong>Autres demandes/commentaires/préoccupations</strong>: OrangeElephantSonics@gmail.com</li>
                </ul>
              </div>
            </section>
            <img 
              src="/GeneralReading.jpg" 
              alt="Descriptive text" 
              className="main-item-last" 
            />
            <div className="scroll-extension"></div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
