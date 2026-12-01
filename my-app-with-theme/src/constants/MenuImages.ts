import { ImageSourcePropType } from "react-native";

import espresso from "@/assets/images/menu/espresso.jpg";
import affogato from "@/assets/images/menu/affogato.jpg";
import cappuccino from "@/assets/images/menu/cappuccino.jpg";
import americano from "@/assets/images/menu/americano.jpg";
import chaiLatte from "@/assets/images/menu/chai-latte.jpg";
import cortado from "@/assets/images/menu/cortado.jpg";
import flatWhite from "@/assets/images/menu/flat-white.jpg";
import hotChocolate from "@/assets/images/menu/hot-chocolate-2.jpg";
import icedLatte from "@/assets/images/menu/iced-latte.jpg";
import irishCoffee from "@/assets/images/menu/irish-coffee-2.jpg";
import latte from "@/assets/images/menu/latte.jpg";
import macchiato from "@/assets/images/menu/machiato.jpg";
import matchaLatte from "@/assets/images/menu/matcha-latte.jpg";
import mocha from "@/assets/images/menu/mocha.jpg";

const MENU_IMAGES: Record<string, ImageSourcePropType> = {
  espresso,
  affogato,
  cappuccino,
  americano,
  "chai-latte": chaiLatte,
  cortado,
  "flat-white": flatWhite,
  "hot-chocolate": hotChocolate,
  "iced-latte": icedLatte,
  "irish-coffee": irishCoffee,
  latte,
  macchiato,
  "matcha-latte": matchaLatte,
  mocha,
};

export default MENU_IMAGES;
