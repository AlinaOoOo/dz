import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import {Button,Select,InputNumber,Radio,Checkbox} from 'antd'
import vaz01 from '/src/assets/f1.png'
import vaz02 from '/src/assets/f2.png'
import vaz03 from '/src/assets/f3.jpg'
import vaz04 from '/src/assets/f4.png'
import vaz05 from '/src/assets/f5.jpg'
import vaz06 from '/src/assets/f6.jpg'
import vaz07 from '/src/assets/f7.jpg'
import vaz08 from '/src/assets/f8.jpg'

function App() {
   const settings = {
    dots: true,          // Точки-индикаторы
    infinite: true,      // Бесконечная прокрутка
    speed: 500,          // Скорость анимации
    slidesToShow: 3,     // Количество видимых слайдов
    slidesToScroll: 1,   // Количество прокручиваемых слайдов

    responsive: [{
      breakpoint: 768,
      settings: {

        dots: true,          // Точки-индикаторы
    infinite: true,      // Бесконечная прокрутка
    speed: 500,          // Скорость анимации
    slidesToShow: 1,     // Количество видимых слайдов
    slidesToScroll: 1,   // Количество прокручиваемых слайдов
      }
    }
  ]
  };







const [price,setPrice]= useState(null);
const [kol,setKol]= useState(null);
const [Res,setRes]= useState(null);
  const handleChange=(value)=>{
    setPrice(value);
   }
  const handleChange1=(value)=>{
  setKol(value);
  }
  const CalcClick= (value) =>{
  setRes(kol * price);
  }




    const [Usl, SetUsl] = useState(null);
  const [Kol, SetKol] = useState(null);
  const [Dos, SetDos] = useState(null);
  const [DopUslugi, SetDopUslugi] = useState([]);

  const Usluga = (e) => {
    SetUsl(e.target.value);
  }

  const Kolvo = (value) => {
    SetKol(value);
  }

  const Dost = (value) => {
    SetDos(value);
  }

  const handleDopUslugi = (checkedValues) => {
    SetDopUslugi((checkedValues));
  }

  const calculateTotal = () => {
    let total = 0;
    
    if (Usl && Kol) {
      total += Usl * Kol; 
    }
    
    if (Dos && Usl==150) {
      total += Dos;
    }

    

    if (DopUslugi.length > 0 && Usl==200) {
      total += DopUslugi.reduce((sum, current) => sum + current, 0)*Kol;
    }
    
    return total;
  }

  const res = calculateTotal();
  return (
    <>
    <div style={{display:"flex",gap:"14px", flexDirection:"column",width:"100wv"}}>
    <div style={{backgroundColor:"gray",padding:"25px",borderRadius:"12px"}}>
    <h1>Расчитать стоимость товара: </h1>
    <div style={{display:"flex",gap:"5px", flexDirection:"column"}}>
    <Select
        placeholder="Выберите товар"
        onChange={handleChange}
        options={[
          { value: 55, label: 'Хлеб' },
          { value: 120, label: 'Молоко' },
          { value: 231, label: 'Сыр' },
        ]}
      />
      <InputNumber  style={{ width: "100%" }}
        placeholder="Введите число" 
        min={1}
        onChange={handleChange1}
      /> 
      <div style={{flexDirection:"row",display:"flex", alignItems:"center", justifyContent:"space-around"}}>
      <Button onClick={CalcClick}>Расчитать</Button>
      <h3>Цена: {Res} руб.</h3>
      </div>
      </div>
      </div>




       <div style={{backgroundColor:"gray",padding:"25px",borderRadius:"12px",width:"100wv"}}>
        <h1>Калькулятор стоимости кондитерских изделий:</h1>

        <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
          <h2>Выберите тип кондитерских изделий: </h2>
          <Radio.Group onChange={Usluga}>
            <Radio value={123}>Конфеты (100грамм)</Radio>
            <Radio value={150}>Пирожиное</Radio>
            <Radio value={200}>Торт</Radio>
          </Radio.Group>
        </div>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
          <h2>Количество кондитерских изделий: </h2>
          <InputNumber 
            onChange={Kolvo} 
            min={1} 
            style={{ maxWidth: "60px", width: "100%", height: "30px" }} 
          /> 
        </div>
     

      <div style={{display: "flex", flexDirection: "row", gap: "25px", justifyContent: "space-around"}}>
        <div style={{display: Usl==150?"flex":"none", flexDirection: "column", gap: "10px", padding: "20px 0 20px 0", alignItems: "center"}}>
          <h2>Начинка: </h2>
          <Select onChange={Dost} style={{width: "400px"}}>
            <Option value={50}>Шоколад</Option>
            <Option value={150}>Малина</Option>
            <Option value={80}>Сгущёнка </Option>
          </Select>
        </div>
        <div style={{display: Usl>150?"flex":"none", flexDirection: "column", gap: "10px", padding: "20px 0 20px 0"}}>
          <h2>Доп. услуги: </h2>
          <Checkbox.Group 
            onChange={handleDopUslugi}
            style={{margin: "10px 0 0 0", justifyContent: "center"}}
          >
            <Checkbox value={50}>Свечки</Checkbox>
            <Checkbox value={100}>Фигурка</Checkbox>
          </Checkbox.Group>
        </div>
      </div>
      <div style={{display: "flex", flexDirection: "row", alignItems: "center", gap: "10px"}}>
        <h1>К оплате: {res} руб.</h1>
      </div>

       </div>
       <div style={{backgroundColor:"gray",padding:"25px",borderRadius:"12px",width:"100wv"}}>
        <div style={{padding:"50px"}}>
    <h1 style={{width:"100%"}}>Слайдер-галерея</h1>
      <Slider {...settings} style={{width:"100%"}} >
        <div className="slide">
            <img src={vaz01} width={300} style={{margin: "0 auto"}}/>
        </div>
       <div className="slide">
          <img src={vaz02} width={300} style={{margin: "0 auto"}}/>
        </div>
        <div className="slide">
          <img src={vaz03} width={300} style={{margin: "0 auto"}}/>
        </div>
        <div className="slide">
          <img src={vaz04} width={300} style={{margin: "0 auto"}}/>
        </div>
        <div className="slide">
          <img src={vaz05} width={300} style={{margin: "0 auto"}}/>
        </div>
        <div className="slide">
          <img src={vaz06} width={300} style={{margin: "0 auto"}}/>
        </div>
        <div className="slide">
          <img src={vaz07} width={300} style={{margin: "0 auto"}}/>
        </div>
        <div className="slide">
          <img src={vaz08} width={300} style={{margin: "0 auto"}}/>
        </div>
      </Slider>
      </div>
       </div>
       </div>
    </>
  )
}

export default App
