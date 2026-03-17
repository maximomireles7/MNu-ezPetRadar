import { generateMapboxImage } from "src/core/utils/utils";

interface FoundPetDto {
  species: string;
  breed: string;
  color: string;
  description: string;
  lat: number;
  lng: number;
  finder_name: string;
  finder_phone: string;
}

interface LostPetDto {
  lat: number;
  lon: number;
}

export const generatePetEmailTemplate = (
  foundPet: FoundPetDto,
  lostPet: LostPetDto
): string => {

  const imageUrl = generateMapboxImage(
    lostPet.lat,
    lostPet.lon,
    foundPet.lat,
    foundPet.lng
  );

  const date = new Date().toLocaleDateString("es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return `
  <!DOCTYPE html>
  <html>
  <head>
      <meta charset="utf-8">
      <style>
        body {
          margin:0;
          padding:0;
          background:#f7f9fc;
          font-family: 'Segoe UI', Arial, sans-serif;
          color:#333;
        }
        .card {
          background:white;
          border-radius:16px;
          overflow:hidden;
          box-shadow:0 4px 12px rgba(0,0,0,0.1);
        }
        .header {
          background:linear-gradient(135deg,#2ECC71,#27AE60);
          padding:30px;
          color:white;
          text-align:center;
        }
        .header h1 {
          margin:0;
          font-size:26px;
        }
        .section {
          padding:30px;
        }
        .section h3 {
          margin-top:0;
          color:#27AE60;
        }
        .map img {
          width:100%;
          border-radius:12px;
          border:1px solid #eee;
        }
        .footer {
          padding:20px;
          border-top:1px solid #eee;
          text-align:center;
          font-size:12px;
          color:#777;
        }
      </style>
  </head>

  <body>
    <table width="100%" style="padding:40px 0">
      <tr>
        <td align="center">
          <table width="600" class="card">

            <!-- HEADER -->
            <tr>
              <td class="header">
                <h1>🐾 Mascota encontrada</h1>
                <p>Podría coincidir con tu reporte</p>
              </td>
            </tr>

            <!-- INFO -->
            <tr>
              <td class="section">
                <h3>Información de la mascota</h3>
                <p><b>Especie:</b> ${foundPet.species}</p>
                <p><b>Raza:</b> ${foundPet.breed}</p>
                <p><b>Color:</b> ${foundPet.color}</p>
                <p style="margin-top:20px">${foundPet.description}</p>
              </td>
            </tr>

            <!-- MAPA -->
            <tr>
              <td class="section map">
                <h3>Ubicación aproximada</h3>
                <img src="${imageUrl}" alt="Mapa de ubicación" />
              </td>
            </tr>

            <!-- CONTACTO -->
            <tr>
              <td class="section">
                <h3>Contacto de quien la encontró</h3>
                <p><b>Nombre:</b> ${foundPet.finder_name}</p>
                <p><b>Teléfono:</b> ${foundPet.finder_phone}</p>
              </td>
            </tr>

            <!-- FOOTER -->
            <tr>
              <td class="footer">
                <p>Reporte generado el ${date}</p>
                <p>Sistema PetRadar</p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
};
