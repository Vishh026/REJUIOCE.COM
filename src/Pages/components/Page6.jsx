const Page5 = () => {
  const img = [
    "/src/assets/i1.svg",
    "/src/assets/i2.svg",
    "/src/assets/i3.svg",
    "/src/assets/i4.svg",
    "/src/assets/i5.svg",
    "/src/assets/i6.svg",
    "/src/assets/i7.svg",
    "/src/assets/i8.svg",
  ];

  return (
    <div className="h-[80vh] w-full bg-white text-center  ">
      <div className="flex justify-center items-start pt-50  text-black ">
 <div className="h-20 w-full flex items-center ">
        {img.map((item, index) => (
          <img
            key={index}
            src={item}
            alt={`logo-${index}`}
            className="h-6 w-auto ml-13"
          />
        ))}
      </div>
      </div>
     
    </div>
  );
};

export default Page5;
