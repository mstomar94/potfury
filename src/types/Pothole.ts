interface Pothole {
  id: string;
  latitude: number;
  longitude: number;
  rating: number;
  reportedAt: string;
  reportCount: number;
  upvotes: number;
  fixed?: boolean;
  photo?: string;
}

export default Pothole;
