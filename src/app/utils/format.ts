export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
};

export const fileNameResumed = (fileName: string) => {
  const parts = fileName.split(".");
  return parts[0].slice(0, 10) + "..." + parts[1];
};
