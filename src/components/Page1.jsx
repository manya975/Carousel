import React from "react";
import Page1 from "../assets/Page1.png";

export default function FirstPage() {
  const tags = [
    "Strategy",
    "search strategy",
    "brand and creative strategy",
  ];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "2rem",
        boxSizing: "border-box",
        background: "rgb(254,250,239)",
        color: "#000",
      }}
    >
      <div style={{ flex: 1, paddingRight: "3rem" }}>
        <h1 style={{  margin:"0px", fontSize: "4rem", fontWeight: "700", lineHeight: "1.1" }}>
          Search & Growth Strategy
        </h1>

        <div style={{ marginTop: "15vh", display: "flex", alignItems: "flex-start" }}>
          <p
            style={{
                margin:"0px",
              fontSize: "22px",
              lineHeight: "1.2",
              maxWidth: "550px",
              width: "50%",
              fontWeight: "600",
              letterSpacing: "-1px",
            }}
          >
            Our search strategy team are your growth partners – navigating the
            digital landscape of today and tomorrow. And every Rise at Seven
            client gets one!
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.3rem",
              marginLeft: "7rem",
              marginTop: "auto",
              marginBottom: "0",
            }}
          >
            {tags.map((tag, index) => (
              <div
                key={index}
                style={{
                  background: "#fff",
                  padding: "0.3rem 0.6rem",
                  borderRadius: "999px",
                  fontSize: "1rem",
                  fontWeight: "500",
                  width: "fit-content",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
        <img
          src={Page1}
          style={{ width: "90%", height: "90%", objectFit: "contain" }}
        />
      </div>
    </div>
  );
}
