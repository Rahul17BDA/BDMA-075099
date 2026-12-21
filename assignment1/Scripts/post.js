const raw=db.getSiblingDB('cinegear_rentals_db').equipment_rentals_cleaned
const dir='05_Data_Validation/'
const checks=JSON.parse(fs.readFileSync(dir+'checks.json','utf8'))
for(const [id,title] of Object.entries(checks)){
 const query=JSON.parse(fs.readFileSync(dir+'queries/'+id+'.json','utf8'))
 const output=raw.aggregate(query).toArray()
 fs.writeFileSync('07_Post_Cleaning_Validation/outputs/'+id+'.json',JSON.stringify(output,null,2))
 print(id,title,JSON.stringify(output).slice(0,320))
}
