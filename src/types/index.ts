export interface CoffeeShop {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  distance?: number;
  rating?: number;
  saved?: boolean;
}

export type RootStackParamList = {
  Root: undefined; // The Tab Navigator
};

export type HomeTabParamList = {
  Home: undefined;
  Saved: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
