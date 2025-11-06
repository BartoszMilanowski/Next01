const InfoFolder = ({ params }) => {
    return (
      <div>
        <h1>Info / page</h1>
        params: {params.path && params.path.join(" / ")}
      </div>
    )
  }
  
  export default InfoFolder
  