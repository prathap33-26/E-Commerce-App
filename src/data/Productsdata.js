import iphone from "../Images/products/iphone.jpg";
import samsungphone from "../Images/products/samsungs23.jpg";
import laptop from "../Images/products/delllaptop.jpg";
import ledtv from "../Images/products/ledtv.jpg";
import headphones from "../Images/products/headphones.jpg";
import tshirt from "../Images/products/tshirt.jpg";
import jeans from "../Images/products/jeans.jpg";
import bat from "../Images/products/bat.jpg";
import football from "../Images/products/football.jpg";
import fridge from "../Images/products/fridge.jpg";
import washingmachine from "../Images/products/washingmachine.jpg";

const product = [

  {
    id: 1,
    name: "iPhone 14",
    details: "Apple smartphone",
    price: 70000,
    category: "Mobiles",
    image:iphone
  },
  {
    id: 2,
    name: "Samsung Galaxy S23",
    details: "Android smartphone",
    price: 65000,
    category: "Mobiles",
    image:samsungphone
  },

  {
    id: 3,
    name: "Laptop",
    details: "Dell Inspiron",
    price: 55000,
    category: "Electronics",
    image:laptop
  },
  {
    id: 4,
    name: "Smart TV",
    details: "Samsung 43 inch LED",
    price: 42000,
    category: "Electronics",
    image:ledtv
  },
  {
    id: 5,
    name: "Headphones",
    details: "Noise cancellation",
    price: 3000,
    category: "Electronics",
    image:headphones
  },

  {
    id: 6,
    name: "T-Shirt",
    details: "Cotton casual wear",
    price: 999,
    category: "Fashion",
    image:tshirt
  },
  {
    id: 7,
    name: "Jeans",
    details: "Slim fit denim",
    price: 1999,
    category: "Fashion",
    image:jeans
  },


  {
    id: 8,
    name: "Cricket Bat",
    details: "English willow",
    price: 2500,
    category: "Sports",
    image:bat
  },
  {
    id: 9,
    name: "Football",
    details: "FIFA approved",
    price: 1200,
    category: "Sports",
    image:football
  },


  {
    id: 10,
    name: "Washing Machine",
    details: "Front load",
    price: 30000,
    category: "Home Appliances",
    image:washingmachine
  },
  {
    id: 11,
    name: "Refrigerator",
    details: "Double door fridge",
    price: 28000,
    category: "Home Appliances",
    image:fridge
  }
];

export default product;
