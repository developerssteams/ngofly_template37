import { useParams } from 'react-router-dom';
import NotFound from './NotFound';
import FoodAndLearningForChildren from './campaigns/FoodAndLearningForChildren';
import OpenAirClasses from './campaigns/OpenAirClasses';
import BooksAndSchoolKitsForGirls from './campaigns/BooksAndSchoolKitsForGirls';
import PlantATreeWithEveryChild from './campaigns/PlantATreeWithEveryChild';
import SavingsGroupsForWomen from './campaigns/SavingsGroupsForWomen';
import CommunityReliefFund from './campaigns/CommunityReliefFund';

/** One component per campaign, picked by the address: /campaigns/<slug> */
const pages = {
  'food-and-learning-for-children': FoodAndLearningForChildren,
  'open-air-classes': OpenAirClasses,
  'books-and-school-kits-for-girls': BooksAndSchoolKitsForGirls,
  'plant-a-tree-with-every-child': PlantATreeWithEveryChild,
  'savings-groups-for-women': SavingsGroupsForWomen,
  'community-relief-fund': CommunityReliefFund,
};

export default function CampaignDetail() {
  const { slug } = useParams();
  const Page = pages[slug] || NotFound;

  return <Page />;
}
