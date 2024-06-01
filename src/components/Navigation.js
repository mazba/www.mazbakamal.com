import React from "react";
import content from '../content';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import {Link as ScrollLink} from 'react-scroll';

export default function Navigation() {
    return (
        <div
        style={{
            background: '#fafafa'
        }}
        >
            <div className="w-11/12 mx-auto py-3 text-gray-700 font-dosis">
                <div className="flex flex-row justify-end md:justify-between">
                    <div className="w-12 hidden sm:block">
                        <LazyLoadImage src={content.header.img} effect="blur" placeholderSrc={process.env.PUBLIC_URL + '/mazbakamal.com2.png'}/>
                    </div>
                    <div className="">
                        {content.nav.links.map((link,index)=>{
                            return <ScrollLink to={link.to} smooth={true}><span key={index} className="text-xl mr-4 cursor-pointer">{link.text}</span></ScrollLink>
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}