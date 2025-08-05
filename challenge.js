const https = require('https')
const { resolve } = require('path')

const makePokeUrl = pokemon => `https://pokeapi.co/api/v2/pokemon/${pokemon}/`
const pikaUrl = makePokeUrl('pikachu')
const bulbasaurUrl=makePokeUrl('bulbasaur')
const charmanderUrl =makePokeUrl('charmander')
const squirtleUrl=makePokeUrl('squirtle')

// const myApiCall = (url, callback) => {
//   https
//     .get(url, resp => {
//       let data = ''
//       resp.on('data', chunk => {
//         data += chunk
//       })
//       resp.on('end', () => {
//         try {
//           callback(null, JSON.parse(data))
//         } catch (e) {
//           callback('Oops, this isn\'t JSON')
//         }
//       })
//     })
//     .on('error', err => {
//       callback(err.message)
//     })
// }

// myApiCall(pikaUrl, (err, res) => {
//   if (err) console.log(res)
//   else console.log(res)
// })

//Now let's make it a Promise

const myPromiseApi =(url)=>{
  return new Promise((resolve,reject)=>{
    https.get(url,resp=>{
      let data = ''
      resp.on('data', chunk => {
        data += chunk
      })
      resp.on('end', () => {
        try{
         resolve(JSON.parse(data))
        }catch(e){
          reject('Failed to parse to json')
        }
      })
    })
    .on('error',err=>{
      reject(err)
    })
  })
}

const getItemUrl=(data)=>{
  try{
    return data.held_items[0].item.url
  }catch(e){
    return e
  }
}

//And call it here...
myPromiseApi(pikaUrl)
.then(value=>getItemUrl(value))
.then(value=>console.log('First Item URL',value))
.catch(err=>console.log(err))


//challenge 3
Promise.all([
  myPromiseApi(bulbasaurUrl),
  myPromiseApi(charmanderUrl),
  myPromiseApi(squirtleUrl)
]).then(results=>console.log(results))
.catch(err=>console.log(err))