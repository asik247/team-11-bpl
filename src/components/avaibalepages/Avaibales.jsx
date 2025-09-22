import React, { use } from 'react';
import Avaibale from './Avaibale';

const Avaibales = ({playersJson}) => {
    const playersAllData = use(playersJson)
    // console.log(playersAllData)
    return (
        <div className='max-w-[950px] mx-auto'>
           <div className='grid md:grid-cols-3 grid-cols-1 gap-5'>
             {
                playersAllData.map(player=><Avaibale key={player.id} player={player}></Avaibale>)
            }
           </div>
           
        </div>
    );
};

export default Avaibales;