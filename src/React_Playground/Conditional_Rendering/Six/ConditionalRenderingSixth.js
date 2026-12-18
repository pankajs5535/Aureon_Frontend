import React from 'react';
import Conditional_Compo_F from './Conditional_Compo_F';
import Conditional_Compo_S from './Conditional_Compo_S';

function ConditionalRenderingSixth() {
    const isPankaj = true;

    return (
        <div>
            <h1>Conditional Rendering - Sixth Example (Ternary)</h1>
            {isPankaj ? <Conditional_Compo_F /> : <Conditional_Compo_S />}
        </div>
    );
}

export default ConditionalRenderingSixth;
