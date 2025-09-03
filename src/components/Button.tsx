interface Props {
  text: string;
}

const Button = ({ text }: Props) => {
  return (
    <button className='bg-Green-400 cursor-pointer text-Green-900 uppercase font-bold text-center h-12 w-full rounded-[5px] hover:bg-Green-200 transition-colors'>
      {text}
    </button>
  );
};

export default Button;
