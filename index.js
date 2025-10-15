function calcularMedia(){
    let numeros=[
    {    
        nome:"Mauricio",
        nota:[10,2]
    },
{
    nome:"Francisco",
    nota:[3,7]
},
{
    nome:"Adalberto",
    nota:[5,4]
},{
   nome: "Cesar Abascal",
   nota: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   nota:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   nota: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   nota: [10, 10, 10, 9, 9.5]
 }

    ];
   
    for(let i=0; i<numeros.length; i++){
    
}; 
    numeros.forEach(aluno => {        
    let soma = 0;                  
     aluno.nota.forEach(n => {       
    soma += n;
});
  
  aluno.media = soma / aluno.nota.length
  console.log()
  console.log("======Saídas======")
  console.log("Atleta:",aluno.nome)
  console.log("Notas Obtidas: ",aluno.nota)
  console.log("Média Válida:",aluno.media)    
    });
   
    
    
   
   
}

calcularMedia()