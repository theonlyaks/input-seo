import {addSeoQuery} from '../../../database/queries';


import { NextResponse } from 'next/server';

export async function POST(req: Request){
  const data = await req.json();
  try {
    const addSeo = await addSeoQuery(data.name,data.email,data.phone,data.message);

    return NextResponse.json({data:addSeo.add_seo});

  } catch (err) {
    return NextResponse.json({ message: 'Internal server error' })
  }
}