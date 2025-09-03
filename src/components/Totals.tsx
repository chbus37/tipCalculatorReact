import Button from './Button';
import TotalItem from './TotalItem';

const Totals = () => {
  return (
    <div className='bg-Green-900 rounded-[15px] py-6 text-white px-8 lg:w-[413px] lg:p-8 lg:flex lg:flex-col lg:justify-between'>
      <div>
        <TotalItem
          text='Tip Amount'
          value={4.27}
        />
        <TotalItem
          text='Total'
          value={32.79}
        />
      </div>
      <Button text='Reset' />
    </div>
  );
};

export default Totals;
