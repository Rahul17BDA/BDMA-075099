"""Run from assignment1 with Python 3.12. All records are fictional."""
import json, random, datetime as dt, copy
from pathlib import Path
rng=random.Random(75099)
cities=['Mumbai','Delhi','Hyderabad','Chennai','Bengaluru']
segments=['Production house','Freelancer','Agency','Creator']
inventory=[('Camera','Cine 6K',6000),('Lens','Prime 50',1500),('Lighting','LED 600',2000),('Audio','Boom Pro',900),('Stabilizer','Axis 3',1200),('Drone','Sky 4K',4500)]
rows=[]
for i in range(197):
    slot=i//18
    unit=(i%18+slot*5)%18
    category,model,rate=inventory[unit%6]
    client=rng.randrange(60)
    start=dt.date(2025,1,1)+dt.timedelta(days=slot*32+rng.randrange(12))
    days=14 if i==80 else rng.randint(1,7)
    delay=rng.choice([0]*8+[1,2])
    due=start+dt.timedelta(days=days)
    discount=10 if days>=5 else 0
    amount=days*rate*(100-discount)//100
    paid=rng.random()<0.85
    rows.append(dict(_id=i+1,rentalId=f'R{i+1:04}',start=str(start),due=str(due),
        customer=dict(id=f'C{client+1:03}',segment=segments[client%4],city=cities[client%5]),
        equipment=dict(id=f'E{unit+1:02}',category=category,model=model,rate=rate),
        pricing=dict(days=days,discountPct=discount,amount=amount),
        returns=dict(actual=str(due+dt.timedelta(days=delay)),delay=delay,condition=rng.choice(['Good']*12+['Damaged'])),
        payment=dict(status='Paid' if paid else 'Unpaid',method=rng.choice(['UPI','Card','Bank transfer']) if paid else None,deposit=2*rate)))
for i in [3,24,64]: del rows[i]['customer']['city']
for i in [12,93]: rows[i]['equipment']['rate']=str(rows[i]['equipment']['rate'])
for i in [31,57]: rows[i]['equipment']['category']=' '+rows[i]['equipment']['category'].lower()+' '
for i in [49,88]: rows[i]['payment']['deposit']*=-1
rows[101]['due']='2025-02-30'
for i in [116,165]: rows[i]['pricing']['amount']+=500
for i in [8,67,130]:
    row=copy.deepcopy(rows[i])
    row['_id']=len(rows)+1
    rows.append(row)
assert all(any(x['customer']['id']==r['customer']['id'] and 'city' in x['customer'] for x in rows) for r in rows if 'city' not in r['customer'])
Path('02_Data/raw_data.json').write_text(json.dumps(rows,indent=2)+'\n')
