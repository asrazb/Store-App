import React from 'react'
import { Link } from 'react-router-dom';
import { TbListDetails } from "react-icons/tb";
import { TbShoppingBagCheck } from "react-icons/tb";
import { shortenText } from '../helpers/helper';
import Styles from "./Card.module.css";

function Card({ data }) {
    const { title, image, price, id } = data
    return (
        <div className={Styles.card}>
            <img src={image} alt={title} />
            <h3>{shortenText(title)}</h3>
            <p>{price} $</p>
            <div className={Styles.actions}>
                <Link to={`/products/${id}`}>
                    <TbListDetails />
                </Link>
                <div>
                    <button>
                        <TbShoppingBagCheck />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Card