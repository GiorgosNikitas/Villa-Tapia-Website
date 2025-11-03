const ThumbnailImage = () => {
  return (
    <>
      <img
        src="/src/assets/images/thumbnail.webp"
        alt="Villa Thumbnail"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/30" />
    </>
  );
};

export default ThumbnailImage;
