export const maskImagePath=name=>'assets/masks/'+name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll(' ','-')+'.webp';
export function maskThumbnails(masks){
 const gallery=document.createElement('div');gallery.className='mask-thumbnails';gallery.setAttribute('aria-label','Mask pictures');
 for(const name of masks){const figure=document.createElement('figure'),image=document.createElement('img'),caption=document.createElement('figcaption');image.src=maskImagePath(name);image.alt=name+' mask';image.width=54;image.height=64;image.loading='lazy';image.decoding='async';caption.textContent=name;figure.append(image,caption);gallery.append(figure)}
 return gallery;
}
