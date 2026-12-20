import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';


// 10-05-2024 Basic
import Ac from './React_Playground/Basic_Practce/First/A';
import ArrowFunctionFirst from './React_Playground/Basic_Practce/Third/ArrowFunctionFirst'; //Dec
import DefaultVsNamedExportFirst from './React_Playground/Basic_Practce/Fourth/DefaultVsNamedExportFirst';
import ClassComponentFirst from './React_Playground/Basic_Practce/Fifth/ClassComponentFirst';
import ClassConstructorFirst from './React_Playground/Basic_Practce/Sixth/ClassConstructorFirst';
import StateClassCompFirst from './React_Playground/Basic_Practce/Seventh/StateClassCompFirst';


//15-05-2026 Component_Data     
import HelloList from './React_Playground/Component_Data/First/HelloList'; //Component_Data
import Homeland from './React_Playground/Component_Data/Second/HomeLand';
import HelloListPropsFirst from './React_Playground/Component_Data/Third/HelloListPropsFirst';
import HelloPropsTableFirst from './React_Playground/Component_Data/Fourth/HelloPropsTableFirst';
import PersonsHouseFirst from './React_Playground/Component_Data/Fifth/PersonsHouseFirst';
import ClassPropFirst from './React_Playground/Component_Data/Sixth/ClassPropFirst';
import DestructingCustFirst from './React_Playground/Component_Data/Seventh/DestructingCustFirst';
import PassMethodParentFirst from './React_Playground/Component_Data/Eighth/PassMethodParentFirst';


import EmployeeEntry from './React_Playground/PropTypes_Ex/EmployeeEntry';


// 25-06-2026 Conditional_Rendering
import ConditionalRenderingFirst from './React_Playground/Conditional_Rendering/First/ConditionalRenderingFirst';
import ConditionalRenderingSecond from './React_Playground/Conditional_Rendering/Second/ConditionalRenderingSecond';
import ConditionalRenderingThird from './React_Playground/Conditional_Rendering/Third/ConditionalRenderingThird';
import ConditionalRenderingFour from './React_Playground/Conditional_Rendering/Four/ConditionalRenderingFour';
import ConditionalRenderingFifth from './React_Playground/Conditional_Rendering/Five/ConditionalRenderingFifth';
import ConditionalRenderingSixth from './React_Playground/Conditional_Rendering/Six/ConditionalRenderingSixth';


// 27-06-2026 Events_Handler
import EventHandlingParentFirst from './React_Playground/Events_Handler/First/EventHandlingParentFirst';
import EventHandlingParentSecond from './React_Playground/Events_Handler/Second/EventHandlingParentSecond';
import FunctionClickParentThird from './React_Playground/Events_Handler/Third/FunctionClickParentThird';
import BindingEventParentFourth from './React_Playground/Events_Handler/Fourth/BindingEventParentFourth';

// 28-06-2026 Form
import FormFirst from './React_Playground/Forms/First/FormFirst';
import FormSecond from './React_Playground/Forms/Second/FormSecond';
import FormThird from './React_Playground/Forms/Third/FormThird';
import FormParentFourth from './React_Playground/Forms/Fourth/FormParentFourth';
import FormParentFifth from './React_Playground/Forms/Fifth/FormParentFifth';
import FormParentSixth from './React_Playground/Forms/Sixth/FormParentSixth';
import FormParentSeventh from './React_Playground/Forms/Seventh/FormParentSeventh';
import FormParentEighth from './React_Playground/Forms/Eighth/FormParentEighth';


// 29-06-2026 Lists_Keys
import ListsKeysParentFirst from './React_Playground/Lists_Keys/First/ListsKeysParentFirst';
import ListsKeysParentSecond from './React_Playground/Lists_Keys/Second/ListsKeysParentSecond';
import ListsKeysParentThird from './React_Playground/Lists_Keys/Third/ListsKeysParentThird';
import ListsKeysParentFourth from './React_Playground/Lists_Keys/Fourth/ListsKeysParentFourth';
import ListsKeysParentFifth from './React_Playground/Lists_Keys/Fifth/ListsKeysParentFifth';
import ListsKeysParentSixth from './React_Playground/Lists_Keys/Sixth/ListsKeysParentSixth';
import ListsKeysParentSeventh from './React_Playground/Lists_Keys/Seventh/ListsKeysParentSeventh';
import ListsKeysParentEighth from './React_Playground/Lists_Keys/Eighth/ListsKeysParentEighth';
import ListsKeysParentNinth from './React_Playground/Lists_Keys/Ninth/ListsKeysParentNinth';
import ListsKeysParentTenth from './React_Playground/Lists_Keys/Tenth/ListsKeysParentTenth';

// 30-06-2026 Hooks
import UseStateParentFirst from "./React_Playground/Hooks/Use_States/First/UseStateParentFirst";
import UseStateParentSecond from "./React_Playground/Hooks/Use_States/Second/UseStateParentSecond";
import UseStateParentThird from "./React_Playground/Hooks/Use_States/Third/UseStateParentThird";
import UseStateParentFourth from "./React_Playground/Hooks/Use_States/Fourth/UseStateParentFourth";
import UseStateParentFifth from "./React_Playground/Hooks/Use_States/Fifth/UseStateParentFifth";
import UseStateParentSixth from "./React_Playground/Hooks/Use_States/Sixth/UseStateParentSixth";
import UseStateParentSeventh from "./React_Playground/Hooks/Use_States/Seventh/UseStateParentSeventh";
import UseStateParentEighth from "./React_Playground/Hooks/Use_States/Eighth/UseStateParentEighth";
import UseStateParentNinth from "./React_Playground/Hooks/Use_States/Ninth/UseStateParentNinth";
import UseStateParentTenth from "./React_Playground/Hooks/Use_States/Tenth/UseStateParentTenth";
import UseEffectParentFirst from "./React_Playground/Hooks/Use_Effects/First/UseEffectParentFirst";
import UseEffectParentSecond from "./React_Playground/Hooks/Use_Effects/Second/UseEffectParentSecond";
import UseEffectParentThird from "./React_Playground/Hooks/Use_Effects/Third/UseEffectParentThird";
import UseEffectParentFourth from "./React_Playground/Hooks/Use_Effects/Fourth/UseEffectParentFourth";
import UseEffectParentFifth from "./React_Playground/Hooks/Use_Effects/Fifth/UseEffectParentFifth";
import UseEffectParentSixth from "./React_Playground/Hooks/Use_Effects/Sixth/UseEffectParentSixth";
import UseEffectParentSeventh from "./React_Playground/Hooks/Use_Effects/Seventh/UseEffectParentSeventh";
import UseEffectParentEighth from "./React_Playground/Hooks/Use_Effects/Eighth/UseEffectParentEighth";
import UseEffectParentNinth from "./React_Playground/Hooks/Use_Effects/Ninth/UseEffectParentNinth";
import UseEffectParentTenth from "./React_Playground/Hooks/Use_Effects/Tenth/UseEffectParentTenth";
import UseContextParentFirst from "./React_Playground/Hooks/Use_Context/First/UseContextParentFirst";
import UseContextParentSecond from "./React_Playground/Hooks/Use_Context/Second/UseContextParentSecond";
import UseContextParentThird from "./React_Playground/Hooks/Use_Context/Third/UseContextParentThird";
import UseContextParentFourth from "./React_Playground/Hooks/Use_Context/Fourth/UseContextParentFourth";
import UseContextParentFifth from "./React_Playground/Hooks/Use_Context/Fifth/UseContextParentFifth";
import UseContextParentSixth from "./React_Playground/Hooks/Use_Context/Sixth/UseContextParentSixth";
import UseContextParentSeventh from "./React_Playground/Hooks/Use_Context/Seventh/UseContextParentSeventh";
import UseContextParentEighth from "./React_Playground/Hooks/Use_Context/Eighth/UseContextParentEighth";
import UseContextParentNinth from "./React_Playground/Hooks/Use_Context/Ninth/UseContextParentNinth";
import UseContextParentTenth from "./React_Playground/Hooks/Use_Context/Tenth/UseContextParentTenth";
import UseRefParentFirst from "./React_Playground/Hooks/Use_Ref/First/UseRefParentFirst";
import UseRefParentSecond from "./React_Playground/Hooks/Use_Ref/Second/UseRefParentSecond";
import UseRefParentThird from "./React_Playground/Hooks/Use_Ref/Third/UseRefParentThird";
import UseRefParentFourth from "./React_Playground/Hooks/Use_Ref/Fourth/UseRefParentFourth";
import UseRefParentFifth from "./React_Playground/Hooks/Use_Ref/Fifth/UseRefParentFifth";
import UseRefParentSixth from "./React_Playground/Hooks/Use_Ref/Sixth/UseRefParentSixth";
import UseRefParentSeventh from "./React_Playground/Hooks/Use_Ref/Seventh/UseRefParentSeventh";
import UseRefParentEighth from "./React_Playground/Hooks/Use_Ref/Eighth/UseRefParentEighth";
import UseRefParentNinth from "./React_Playground/Hooks/Use_Ref/Ninth/UseRefParentNinth";
import UseRefParentTenth from "./React_Playground/Hooks/Use_Ref/Tenth/UseRefParentTenth";
import UseCallbackParentFirst from "./React_Playground/Hooks/Use_Callback/First/UseCallbackParentFirst";
import UseCallbackParentSecond from "./React_Playground/Hooks/Use_Callback/Second/UseCallbackParentSecond";
import UseCallbackParentThird from "./React_Playground/Hooks/Use_Callback/Third/UseCallbackParentThird";
import UseCallbackParentFourth from "./React_Playground/Hooks/Use_Callback/Fourth/UseCallbackParentFourth";
import UseCallbackParentFifth from "./React_Playground/Hooks/Use_Callback/Fifth/UseCallbackParentFifth";
import UseCallbackParentSixth from "./React_Playground/Hooks/Use_Callback/Sixth/UseCallbackParentSixth";
import UseCallbackParentSeventh from "./React_Playground/Hooks/Use_Callback/Seventh/UseCallbackParentSeventh";
import UseCallbackParentEighth from "./React_Playground/Hooks/Use_Callback/Eighth/UseCallbackParentEighth";
import UseCallbackParentNinth from "./React_Playground/Hooks/Use_Callback/Ninth/UseCallbackParentNinth";
import UseCallbackParentTenth from "./React_Playground/Hooks/Use_Callback/Tenth/UseCallbackParentTenth";
import UseMemoParentFirst from "./React_Playground/Hooks/Use_Memo/First/UseMemoParentFirst";
import UseMemoParentSecond from "./React_Playground/Hooks/Use_Memo/Second/UseMemoParentSecond";
import UseMemoParentThird from "./React_Playground/Hooks/Use_Memo/Third/UseMemoParentThird";
import UseMemoParentFourth from "./React_Playground/Hooks/Use_Memo/Fourth/UseMemoParentFourth";
import UseMemoParentFifth from "./React_Playground/Hooks/Use_Memo/Fifth/UseMemoParentFifth";
import UseMemoParentSixth from "./React_Playground/Hooks/Use_Memo/Sixth/UseMemoParentSixth";
import UseMemoParentSeventh from "./React_Playground/Hooks/Use_Memo/Seventh/UseMemoParentSeventh";
import UseMemoParentEighth from "./React_Playground/Hooks/Use_Memo/Eighth/UseMemoParentEighth";
import UseMemoParentNinth from "./React_Playground/Hooks/Use_Memo/Ninth/UseMemoParentNinth";
import UseMemoParentTenth from "./React_Playground/Hooks/Use_Memo/Tenth/UseMemoParentTenth";
import CustomHookParentFirst from "./React_Playground/Hooks/Custom_Hooks/First/CustomHookParentFirst";
import CustomHookParentSecond from "./React_Playground/Hooks/Custom_Hooks/Second/CustomHookParentSecond";
import CustomHookParentThird from "./React_Playground/Hooks/Custom_Hooks/Third/CustomHookParentThird";
import CustomHookParentFourth from "./React_Playground/Hooks/Custom_Hooks/Fourth/CustomHookParentFourth";
import CustomHookParentFifth from "./React_Playground/Hooks/Custom_Hooks/Fifth/CustomHookParentFifth";
import CustomHookParentSixth from "./React_Playground/Hooks/Custom_Hooks/Sixth/CustomHookParentSixth";
import CustomHookParentSeventh from "./React_Playground/Hooks/Custom_Hooks/Seventh/CustomHookParentSeventh";
import CustomHookParentEighth from "./React_Playground/Hooks/Custom_Hooks/Eighth/CustomHookParentEighth";
import CustomHookParentNinth from "./React_Playground/Hooks/Custom_Hooks/Ninth/CustomHookParentNinth";
import CustomHookParentTenth from "./React_Playground/Hooks/Custom_Hooks/Tenth/CustomHookParentTenth";




// 01-07-2026 Routing
import RouterFirst from './React_Playground/Router/First/RouterFirst';
import RouterSecond from './React_Playground/Router/Second/RouterSecond';
import RouterThird from './React_Playground/Router/Third/RouterThird';
import RouterFourth from './React_Playground/Router/Fourth/RouterFourth';
import RouterParentFifth from "./React_Playground/Router/Fifth/RouterParentFifth";
import RouterParentSixth from "./React_Playground/Router/Sixth/RouterParentSixth";
import RouterParentSeventh from "./React_Playground/Router/Seventh/RouterParentSeventh";
import RouterParentEighth from "./React_Playground/Router/Eighth/RouterParentEighth";
import RouterParentNinth from "./React_Playground/Router/Ninth/RouterParentNinth";
import RouterParentTenth from "./React_Playground/Router/Tenth/RouterParentTenth";



// 18-9-2026



// Black December

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>

    {/* // 18 - 09 -2026 */}
    {/* <EventHandlingFirst /> */}

    {/* Routing */}
    {/* 28-06-2026  */}
    {/* <RouterParentTenth /> */}
    {/* <RouterParentNinth /> */}
    {/* <RouterParentEighth /> */}
    {/* <RouterParentSeventh /> */}
    {/* <RouterParentSixth /> */}
    {/* <RouterParentFifth /> */}
    {/* <RouterParentFourth /> */}
    {/* <RouterParentThird /> */}
    {/* <RouterParentSecond /> */}
    {/* <RouterParentFirst /> */}

    {/* List Key  */}
    {/* 29 - 06 -2026 */}

    {/* <ListsKeysParentTenth /> */}

    {/* <ListsKeysParentNinth /> */}

    {/* <ListsKeysParentEighth /> */}

    {/* <ListsKeysParentSeventh /> */}

    {/* <ListsKeysParentSixth /> */}

    {/* <ListsKeysParentFifth /> */}

    {/* <ListsKeysParentFourth /> */}

    {/* <ListsKeysParentThird /> */}

    {/* <ListsKeysParentSecond /> */}

    {/* <ListsKeysParentFirst /> */}


    {/* 30-06-2026 Hooks */}

    {/* // Use_States */}
    {/* <UseStateParentTenth /> */}
    {/* <UseStateParentNinth /> */}
    {/* <UseStateParentEighth /> */}
    {/* <UseStateParentSeventh /> */}
    {/* <UseStateParentSixth /> */}
    {/* <UseStateParentFifth /> */}
    {/* <UseStateParentFourth /> */}
    {/* <UseStateParentThird /> */}
    {/* <UseStateParentSecond /> */}
    {/* <UseStateParentFirst /> */}

    {/* // Use_Effects */}
    {/* <UseEffectParentTenth /> */}
    {/* <UseEffectParentNinth /> */}
    {/* <UseEffectParentEighth /> */}
    {/* <UseEffectParentSeventh /> */}
    {/* <UseEffectParentSixth /> */}
    {/* <UseEffectParentFifth /> */}
    {/* <UseEffectParentFourth /> */}
    {/* <UseEffectParentThird /> */}
    {/* <UseEffectParentSecond /> */}
    {/* <UseEffectParentFirst /> */}

    {/* // Use_Context */}
    {/* <UseContextParentTenth /> */}
    {/* <UseContextParentNinth /> */}
    {/* <UseContextParentEighth /> */}
    {/* <UseContextParentSeventh /> */}
    {/* <UseContextParentSixth /> */}
    {/* <UseContextParentFifth /> */}
    {/* <UseContextParentFourth /> */}
    {/* <UseContextParentThird /> */}
    {/* <UseContextParentSecond /> */}
    {/* <UseContextParentFirst /> */}

    {/* // Use_Ref */}
    {/* <UseRefParentTenth /> */}
    {/* <UseRefParentNinth /> */}
    {/* <UseRefParentEighth /> */}
    {/* <UseRefParentSeventh /> */}
    {/* <UseRefParentSixth /> */}
    {/* <UseRefParentFifth /> */}
    {/* <UseRefParentFourth /> */}
    {/* <UseRefParentThird /> */}
    {/* <UseRefParentSecond /> */}
    {/* <UseRefParentFirst /> */}

    {/* // Use_Callback */}
    {/* <UseCallbackParentTenth /> */}
    {/* <UseCallbackParentNinth /> */}
    {/* <UseCallbackParentEighth /> */}
    {/* <UseCallbackParentSeventh /> */}
    {/* <UseCallbackParentSixth /> */}
    {/* <UseCallbackParentFifth /> */}
    {/* <UseCallbackParentFourth /> */}
    {/* <UseCallbackParentThird /> */}
    {/* <UseCallbackParentSecond /> */}
    {/* <UseCallbackParentFirst /> */}

    {/* // Use_Memo */}
    {/* <UseMemoParentTenth /> */}
    {/* <UseMemoParentNinth /> */}
    {/* <UseMemoParentEighth /> */}
    {/* <UseMemoParentSeventh /> */}
    {/* <UseMemoParentSixth /> */}
    {/* <UseMemoParentFifth /> */}
    {/* <UseMemoParentFourth /> */}
    {/* <UseMemoParentThird /> */}
    {/* <UseMemoParentSecond /> */}
    {/* <UseMemoParentFirst /> */}

    {/* // Custom_Hooks */}
    {/* <CustomHookParentTenth /> */}
    {/* <CustomHookParentNinth /> */}
    {/* <CustomHookParentEighth /> */}
    {/* <CustomHookParentSeventh /> */}
    {/* <CustomHookParentSixth /> */}
    {/* <CustomHookParentFifth /> */}
    {/* <CustomHookParentFourth /> */}
    {/* <CustomHookParentThird /> */}
    {/* <CustomHookParentSecond /> */}
    {/* <CustomHookParentFirst /> */}





    {/* Form  */}
    {/* 28 - 06 -2026 */}

    {/* <FormParentEighth /> */}
    {/* <FormParentSeventh /> */}
    {/* <FormParentSixth /> */}
    {/* <FormParentFifth /> */}
    {/* <FormParentFourth /> */}
    {/* <FormThird /> */}
    {/* <FormSecond /> */}
    {/* <FormFirst /> */}




    {/* Event handler  */}
    {/* 27 - 06 -2026 */}

    {/* <BindingEventParentFourth /> */}

    {/* <FunctionClickParentThird /> */}

    {/* <EventHandlingParentSecond /> */}

    {/* <EventHandlingParentFirst />  */}



    {/* Conditional_Rendering */}
    {/* 25 - 06 -2026 */}

    {/* <ConditionalRenderingSixth /> */}

    {/* <ConditionalRenderingFifth /> */}

    {/* <ConditionalRenderingFour/> */}

    {/* <ConditionalRenderingThird /> */}

    {/* <ConditionalRenderingSecond /> */}

    {/* <ConditionalRenderingFirst /> */}


    {/* Component_Data */}
    {/* 15 - 05 -2026 */}

    {/* <PassMethodParentFirst /> */}

    {/* <DestructingCustFirst /> */}

    {/* <ClassPropFirst /> */}

    {/* <PersonsHouseFirst /> */}

    {/* <HelloPropsTableFirst /> */}

    {/* <HelloListPropsFirst /> */}

    {/* <Homeland /> */}

    {/* <EmployeeEntry /> */}

    {/* <ParentChildFour /> */}

    {/* <ParentChild /> */}

    {/* <HelloList /> */}

    {/* <App /> */}



    {/* Basic_Practce */}
    {/* 31 - 06 -2024 */}

    {/* <StateClassCompFirst /> */}

    {/* <ClassConstructorFirst /> */}

    {/* <ClassComponentFirst /> */}

    {/* <DefaultVsNamedExportFirst /> */}

    {/* <ArrowFunctionFirst /> */}

    {/* <Ac/> */}

  </>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
