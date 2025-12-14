type TitleProps = {
  text: number;
};

export function Title({ text }: TitleProps) {
  const resultado = 0 
  
  setInterval(() =>{
    resultado + 1
  }, 1000)

  return (
    <div>
      <h2>{text}</h2>
      <p>Número exibido: {resultado}</p>
    </div>
  );
}