const d=db.getSiblingDB('cinegear_rentals_db'), raw=d.equipment_rentals_raw
const seen=new Map(), log=[], rows=[]
const cities=new Map(raw.aggregate([{$group:{_id:'$customer.id',cities:{$addToSet:'$customer.city'}}}]).toArray().map(x=>[x._id,x.cities]))
for(const row of raw.find().sort({_id:1}).toArray()){
 const payload={...row}, key=row.rentalId
 delete payload._id
 if(seen.has(key)){
  if(seen.get(key)!==JSON.stringify(payload)) throw Error('Conflicting ID '+key)
  log.push({_id:row._id,key,action:'Remove identical later copy'})
  continue
 }
 seen.set(key,JSON.stringify(payload))
 const set=(obj,field,value,reason)=>{
  if(obj[field]!==value){
   log.push({_id:row._id,key,field,before:obj[field]??'missing',after:value,reason})
   obj[field]=value
  }
 }
 const {equipment:e,customer:c,pricing:p,payment:b}=row
 if(!c.city){
  const values=cities.get(c.id)
  if(values.length!==1) throw Error('Ambiguous city')
  set(c,'city',values[0],'Unique profile city')
 }
 set(e,'rate',Number(e.rate),'Numeric daily rate')
 set(e,'category',e.category.trim().toLowerCase().replace(/^./,x=>x.toUpperCase()),'Canonical spelling')
 set(b,'deposit',2*e.rate,'Two daily rates')
 set(row,'due',new Date(Date.parse(row.start)+86400000*p.days).toISOString().slice(0,10),'Pickup plus booked days')
 set(p,'amount',p.days*e.rate*(100-p.discountPct)/100,'Contract after discount')
 rows.push(row)
}
if(rows.length!==197 || log.length!==15 || d.getCollectionNames().includes('equipment_rentals_cleaned')) throw Error('Check source or existing collection')
const clean=d.createCollection('equipment_rentals_cleaned')
const target=d.equipment_rentals_cleaned
target.createIndex({rentalId:1},{unique:true})
target.insertMany(rows)
fs.writeFileSync('06_Data_Cleaning/changes.json',JSON.stringify(log,null,2))
fs.writeFileSync('02_Data/cleaned_data.json',JSON.stringify(target.find().sort({_id:1}).toArray(),null,2))
