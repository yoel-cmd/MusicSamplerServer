import {  GetObjectCommand, ListObjectsV2Command, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const client = new S3Client({
  forcePathStyle: true,
  region: 'us-east-1',
  endpoint: 'https://xdralwawezlnciucmunw.storage.supabase.co/storage/v1/s3',
  credentials: {
    accessKeyId: "6950149425742efb5c576f2e4a5054c6",
    secretAccessKey: "fc3efbedecf4d237c3496eba0906b1a8af77cb2156d715b10486812a3f33e3d7"
  }
})


const listFiles=async(nameFolder)=>{
    const comand=new ListObjectsV2Command({
        Bucket:"allMusic",
        Prefix:nameFolder
    })
    const send=await client.send(comand)
    return send.Contents;
}

const getUrls=async(nameFolder)=>{
    const data=await listFiles(nameFolder)
    const urls=await Promise.all(data.map(async(file)=>{
        const key= new GetObjectCommand({
            Bucket:"allMusic",
            Key:file.Key
        })
        return await getSignedUrl(client,key,{expiresIn:3600})
    }))
    return urls
}

export default getUrls;





