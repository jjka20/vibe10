function App() {
  return (
    <div style={{
      backgroundColor: "black",
      color: "#00FF00",
      fontFamily: "monospace",
      padding: "20px",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      // Removed justifyContent: space-between to control spacing manually
    }}>
      
      <div>
        {/* Header */}
        <h1 style={{ marginTop: "50px", marginBottom: "60px", color: "#00FF00" }}>
          isograve
        </h1>

        {/* File list */}
        <ul style={{ listStyleType: "none", padding: 0 }}>
          <li style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginTop: "40px",
            maxWidth: "1000px"
          }}>
            
            {/* Left column */}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span>Windows10 LTSC</span>
              {[...Array(8)].map((_, i) => (
                <span key={i} style={{ color: "#00FF00", marginTop: "5px" }}>Reserved</span>
              ))}
            </div>

            {/* Right column */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
              <a
                href="/en-us_windows_10_iot_enterprise_ltsc_2021_x64_dvd_257ad90f.iso"
                download
                style={{ color: "#00FF00", textDecoration: "none" }}
              >
                en-us_windows_10_iot_enterprise_ltsc_2021_x64_dvd_257ad90f
              </a>
              {[...Array(8)].map((_, i) => (
                <span key={i} style={{ color: "#00FF00", marginTop: "5px" }}>Reserved</span>
              ))}
            </div>

          </li>
        </ul>

        {/* Ad Banner */}
        <div style={{
          marginTop: "180px", // increased further to lower the banner
          marginBottom: "20px",
          padding: "20px",
          textAlign: "center",
          border: "2px dashed #00FF00",
          fontWeight: "bold"
        }}>
          Advertise Here
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        textAlign: "center",
        color: "#00FF00",
        fontSize: "0.95rem",
        marginTop: "0px"
      }}>
        Contact webmaster at jj.ka@outlook.com
      </footer>

    </div>
  );
}

export default App;