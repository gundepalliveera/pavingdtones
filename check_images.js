import fs from 'fs';

const urls = [
  "https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62",
  "https://images.unsplash.com/photo-1600585152220-90363fe7e115",
  "https://images.unsplash.com/photo-1599422314077-f4dfdaa4cd55",
  "https://images.unsplash.com/photo-1598928506311-c55ded91a20c",
  "https://images.unsplash.com/photo-1560185127-6ed189bf02f4",
  "https://images.unsplash.com/photo-1588854337115-1c67d9247e4d",
  "https://images.unsplash.com/photo-1618220179428-22790b461013",
  "https://images.unsplash.com/photo-1581093458791-9d42c3c1e6d4",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
  "https://images.unsplash.com/photo-1523419409543-a5e549c1c1f9",
  "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7",
  "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf",
  "https://images.unsplash.com/photo-1582582494700-7c6c1b36a0a0",
  "https://images.unsplash.com/photo-1502005097973-6a7082348e28",
  "https://images.unsplash.com/photo-1582582621959-48d27397dc69",
  "https://images.unsplash.com/photo-1590642917073-8cdbd82c69d2",
  "https://images.unsplash.com/photo-1599423300746-b62533397364",
  "https://images.unsplash.com/photo-1605146769289-440113cc3d00",
  "https://images.unsplash.com/photo-1621905252507-b35492cc74b4",
  "https://images.unsplash.com/photo-1519677100203-a0e668c92439",
  "https://images.unsplash.com/photo-1506806732259-39c2d0268443",
  "https://images.unsplash.com/photo-1501594907352-04cda38ebc29",
  "https://images.unsplash.com/photo-1501854140801-50d01698950b",
  "https://images.unsplash.com/photo-1535905557558-afc4877a26fc",
  "https://images.unsplash.com/photo-1529429617124-aee7119e4c6d",
  "https://images.unsplash.com/photo-1588854337221-4cf9fa96059c",
  "https://images.unsplash.com/photo-1581093588401-22c0bba56c7a",
  "https://images.unsplash.com/photo-1566837945700-30057527ade0",
  "https://images.unsplash.com/photo-1576941089067-2de3c901e126",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1524813686514-a57563d77965",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1494526585095-c41746248156",
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
  "https://images.unsplash.com/photo-1482192505345-5655af888cc4",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
  "https://images.unsplash.com/photo-1526401485004-2aa7f3a2f3f5",
  "https://images.unsplash.com/photo-1602524209653-7f6c0b0bca04",
  "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17",
  "https://images.unsplash.com/photo-1597149959053-9c3e1b1f3f08"
];

async function check() {
  const working = [];
  for (const url of urls) {
    try {
      const res = await fetch(url, { method: 'HEAD' });
      if (res.ok) {
        working.push(url);
      }
    } catch (e) {
      // ignore
    }
  }
  console.log(JSON.stringify(working, null, 2));
}

check();
