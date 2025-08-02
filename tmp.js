const initialData = [
    { title: "Title 1", value: 2 },
    { title: "Title 2", value: 3 },
    { title: "Title 1", value: 4 },
    { title: "Title 3", value: 10 },
    { title: "Title 4", value: 6 },
    { title: "Title 1", value: 5 }
  ];
  
  // ---- IMPLEMENT IT ----
  
  function doubleValue(data) {
    return data.map((i)=>{
        return {...i, value: i.value * 2 }
    })
  }
  
  function filterByTitle(title ) {
    return (data) => data.filter((d) =>{
        return d.title == title
    })
    
  }
  
  // ----------------------
  
  function run(data) {
    return [doubleValue, filterByTitle("Title 1")].reduce(
      (data, fn) => fn(data),
      data
    );
  }

// function run(data) {
//     return [doubleValue, filterByTitle("Title 1")].reduce((data, fn)=>{
//         fn(data)
//         console.log(data,fn)
//     }
      
//     );
//   }
  
//  console.log( doubleValue(initialData))
// console.log( filterByTitle(initialData, "Title 1"))
  const result = run(initialData);
  console.log(result)
  
  // result:
  // [
  //    { title: "Title 1", value: 4 },
  //    { title: "Title 1", value: 8 },
  //    { title: "Title 1", value: 10 }
  // ]
  
//   document.body.innerText = JSON.stringify(result, null, 2);

https://codepen.io/jaw4ik/embed/XWGyPXE?default-tab=js%2Cresult&editable=true