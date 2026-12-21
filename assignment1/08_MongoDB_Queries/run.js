const c=db.getSiblingDB('cinegear_rentals_db').equipment_rentals_cleaned
const folder='08_MongoDB_Queries/'
const queries=[
 [{$group:{_id:'$equipment.category',billed:{$sum:'$pricing.amount'}}},{$sort:{billed:-1,_id:1}}],
 [{$group:{_id:'$equipment.model',bookings:{$sum:1},days:{$sum:'$pricing.days'}}},{$sort:{bookings:-1,days:-1,_id:1}}],
 {filter:{'returns.delay':{$gt:0}},projection:{_id:0,rentalId:1,'customer.id':1,'returns.delay':1},sort:{'returns.delay':-1,rentalId:1}},
 {filter:{},projection:{_id:0,rentalId:1,'equipment.model':1,'pricing.amount':1},sort:{'pricing.amount':-1,rentalId:1},limit:5},
 [{$group:{_id:'$customer.city',bookings:{$sum:1}}},{$sort:{bookings:-1,_id:1}}],
 [{$match:{'returns.condition':'Damaged'}},{$group:{_id:'$equipment.category',damaged:{$sum:1}}},{$sort:{damaged:-1,_id:1}}],
 [{$group:{_id:'$equipment.category',meanDays:{$avg:'$pricing.days'}}},{$sort:{meanDays:-1,_id:1}}],
 [{$match:{$and:[{'payment.status':'Unpaid'},{'pricing.amount':{$gt:0}}]}},{$group:{_id:null,outstanding:{$sum:'$pricing.amount'},invoices:{$sum:1}}}]
]
queries.forEach((q,i)=>{
 const id='Q0'+(i+1), result=Array.isArray(q)?c.aggregate(q).toArray():c.find(q.filter,q.projection).sort(q.sort).limit(q.limit||0).toArray()
 for(const [path,value] of [['queries',q],['outputs',result]]) fs.writeFileSync(folder+path+'/'+id+'.json',JSON.stringify(value,null,2))
 print(id,result.length,JSON.stringify(result).slice(0,350))
})
print('Count',c.countDocuments())
