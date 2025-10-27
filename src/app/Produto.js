export default function Produto({produto}){
const { nome, descricao, preco, imagemUrl } = produto;

  const cardStyle = {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#000000ff",
    borderRadius: "8px",
    marginBottom: "15px",
    padding: "10px",
    boxShadow: "0 2px 6px rgba(255, 255, 255, 1)"
  };

  const imageStyle = {
    width: "100px",
    height: "100px",
    borderRadius: "8px",
    objectFit: "cover",
    marginRight: "20px"
  };

  const infoStyle = {
    flex: 1     
  };

  const nomeStyle = {
    fontSize: "1.2rem",
    fontWeight: "bold",
    margin: "0 0 5px"
  };

  const descricaoStyle = {
    color: "#ffffffff",
    margin: "0 0 5px"
  };

  const precoStyle = {
    fontWeight: "bold",
    color: "#ffffffff"
  };

  return (
    <div style={cardStyle}>
      <img src={imagemUrl} alt={nome} style={imageStyle} />
      <div style={infoStyle}>
        <h3 style={nomeStyle}>{nome}</h3>
        <p style={descricaoStyle}>{descricao}</p>
        <p style={precoStyle}>R$ {preco.toFixed(2)}</p>
      </div>
    </div>
  );
}