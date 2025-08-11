export const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount)
}

export function isValidPage(value: number) {
    if (value == null) {
      return false;
    }
    
    if (typeof value !== 'number' && isNaN(value)) {
      return false;
    }
    if (value <= 0) {
      return false;
    }
  
    if (!Number.isInteger(value)) {
      return false;
    }

    return true;
}

export const isAvailable = (stock: number) => stock > 0

export function getImagePath(image: string) {
  if (image.startsWith('https://res.cloudinary.com')) return image;
  const baseUrl = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || '';
  return `${baseUrl}/img/${image}`;
}

/* export function getImagePath(image: string){
  const cloudinaryBaseUrl = 'https://res.cloudinary.com'; 
  if(image.startsWith(cloudinaryBaseUrl)){
    return image
  }else {
    if(process.env.API_URL){
      return `${process.env.API_URL}/img/${image}`
    }else {
      return `${process.env.NEXT_PUBLIC_API_URL}/img/${image}`
    }
  } */