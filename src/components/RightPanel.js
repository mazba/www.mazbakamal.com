import React from "react";
import content from '../content';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import {Link as ScrollLink} from 'react-scroll';
import Bio from "./Bio";

export default function RightPanel() {
    return (
        <div class="md:w-3/5 md:h-screen md:overflow-y-auto md:ml-auto">
            <div className="flex flex-col px-2">
                {/* <Bio /> */}
                <div className="py-3 px-3 my-3 bg-editor-background rounded-md border border-gray-200 shadow-md w-full h-auto">
                    <div className="flex flex-row">
                        <div className="h-3 w-3 mr-1 bg-green-300 rounded-full"></div>
                        <div className="h-3 w-3 mr-1 bg-gray-300 rounded-full"></div>
                        <div className="h-3 w-3 mr-1 bg-gray-300 rounded-full"></div>
                    </div>
                    <div>
                    <div>
                        <div className="p-2 md:px-4">
                            <h1 className="text-2xl font-semibold text-gray-700">Projects I am Proud of</h1>
                            <div className="">
                                <div>
                                <h2>Project Title</h2>
                                </div>
                                <div className="flex flex-col md:flex-row">
                                    <div className="md:w-4/6 pt-3 md:pt-0">
                                        <p className="text-gray-800 text-justify md:text-left">This curated list contains 390 awesome open-source projects with a total of 1.6M stars grouped into 28 categories. All projects are ranked by a project-quality score, which is calculated based on various metrics automatically collected from GitHub and different package managers. If you like to add or update projects, feel free to open an issue, submit a pull request, or directly edit the projects.yaml. Contributions are very welcome!...</p>
                                        <div className="pt-4">
                                            <span className="bg-gray-200 text-gray-700 px-1 text-sm rounded-sm mx-1">Python</span>
                                            <span className="bg-gray-200 text-gray-700 px-1 text-sm rounded-sm mx-1">Python</span>
                                            <span className="bg-gray-200 text-gray-700 px-1 text-sm rounded-sm mx-1">Python</span>
                                        </div>
                                    </div>
                                    <div className="w-full md:h-64 md:w-2/6 md:mr-2 py-2">
                                        <img className="h-full rounded-sm" src="https://www.igmguru.com/uploads/products/data-science--with-python-igmguru_176161162_xl.jpg"/>
                                    </div>
                                </div>
                            </div>
                            {/* <div>
                                <div>Project Title</div>
                                <div>Project short description. loren ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</div>
                                <div>
                                    <img className="h-full rounded-sm" src="https://www.igmguru.com/uploads/products/data-science--with-python-igmguru_176161162_xl.jpg"/>
                                </div>
                            </div> */}
                        </div>
                    </div>
                    </div>
                </div>
                <div className="py-3 px-3 my-3 bg-yellow-200 rounded-md border border-gray-200 shadow-md w-full h-auto">
                    <div className="flex flex-row">
                        <div className="h-3 w-3 mr-1 bg-green-300 rounded-full"></div>
                        <div className="h-3 w-3 mr-1 bg-gray-300 rounded-full"></div>
                        <div className="h-3 w-3 mr-1 bg-gray-300 rounded-full"></div>
                    </div>
                    <div>
                    <div>
                        <div className="p-2 md:px-4">
                            <h1 className="text-2xl font-semibold text-gray-700 pb-3">10 Reasons Why Python is Good for Data</h1>
                            <div className="flex flex-col md:flex-row">
                                <div className="w-full md:h-64 md:w-2/6 md:mr-2 py-2">
                                    <img className="h-full rounded-sm" src="https://www.igmguru.com/uploads/products/data-science--with-python-igmguru_176161162_xl.jpg"/>
                                </div>
                                <div className="md:w-4/6 pt-3 md:pt-0">
                                    <p className="text-gray-800 text-justify md:text-left">This curated list contains 390 awesome open-source projects with a total of 1.6M stars grouped into 28 categories. All projects are ranked by a project-quality score, which is calculated based on various metrics automatically collected from GitHub and different package managers. If you like to add or update projects, feel free to open an issue, submit a pull request, or directly edit the projects.yaml. Contributions are very welcome!...</p>
                                    <div className="pt-4">
                                        <span className="bg-gray-200 text-gray-700 px-1 text-sm rounded-sm mx-1">Python</span>
                                        <span className="bg-gray-200 text-gray-700 px-1 text-sm rounded-sm mx-1">Python</span>
                                        <span className="bg-gray-200 text-gray-700 px-1 text-sm rounded-sm mx-1">Python</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
                <div className="py-3 px-3 my-3 bg-yellow-100 rounded-md border border-gray-200 shadow-md w-full h-auto">
                    <div className="flex flex-row">
                        <div className="h-3 w-3 mr-1 bg-green-300 rounded-full"></div>
                        <div className="h-3 w-3 mr-1 bg-gray-300 rounded-full"></div>
                        <div className="h-3 w-3 mr-1 bg-gray-300 rounded-full"></div>
                    </div>
                    <div>
                    <div>
                        <div className="p-2 md:px-4">
                            <h1 className="text-2xl font-semibold text-gray-700 pb-3">10 Reasons Why Python is Good for Data</h1>
                            <div className="flex flex-col md:flex-row">
                                <div className="w-full md:h-64 md:w-2/6 md:mr-2 py-2">
                                    <img className="h-full rounded-sm" src="https://www.igmguru.com/uploads/products/data-science--with-python-igmguru_176161162_xl.jpg"/>
                                </div>
                                <div className="md:w-4/6 pt-3 md:pt-0">
                                    <p className="text-gray-800 text-justify md:text-left">This curated list contains 390 awesome open-source projects with a total of 1.6M stars grouped into 28 categories. All projects are ranked by a project-quality score, which is calculated based on various metrics automatically collected from GitHub and different package managers. If you like to add or update projects, feel free to open an issue, submit a pull request, or directly edit the projects.yaml. Contributions are very welcome!...</p>
                                    <div className="pt-4">
                                        <span className="bg-gray-200 text-gray-700 px-1 text-sm rounded-sm mx-1">Python</span>
                                        <span className="bg-gray-200 text-gray-700 px-1 text-sm rounded-sm mx-1">Python</span>
                                        <span className="bg-gray-200 text-gray-700 px-1 text-sm rounded-sm mx-1">Python</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
                <div className="py-3 px-3 my-3 bg-yellow-200 rounded-md border border-gray-200 shadow-md w-full h-auto">
                    <div className="flex flex-row">
                        <div className="h-3 w-3 mr-1 bg-green-300 rounded-full"></div>
                        <div className="h-3 w-3 mr-1 bg-gray-300 rounded-full"></div>
                        <div className="h-3 w-3 mr-1 bg-gray-300 rounded-full"></div>
                    </div>
                    <div>
                    <div>
                        <div className="p-2 md:px-4">
                            <h1 className="text-2xl font-semibold text-gray-700 pb-3">10 Reasons Why Python is Good for Data</h1>
                            <div className="flex flex-col md:flex-row">
                                <div className="w-full md:h-64 md:w-2/6 md:mr-2 py-2">
                                    <img className="h-full rounded-sm" src="https://www.igmguru.com/uploads/products/data-science--with-python-igmguru_176161162_xl.jpg"/>
                                </div>
                                <div className="md:w-4/6 pt-3 md:pt-0">
                                    <p className="text-gray-800 text-justify md:text-left">This curated list contains 390 awesome open-source projects with a total of 1.6M stars grouped into 28 categories. All projects are ranked by a project-quality score, which is calculated based on various metrics automatically collected from GitHub and different package managers. If you like to add or update projects, feel free to open an issue, submit a pull request, or directly edit the projects.yaml. Contributions are very welcome!...</p>
                                    <div className="pt-4">
                                        <span className="bg-gray-200 text-gray-700 px-1 text-sm rounded-sm mx-1">Python</span>
                                        <span className="bg-gray-200 text-gray-700 px-1 text-sm rounded-sm mx-1">Python</span>
                                        <span className="bg-gray-200 text-gray-700 px-1 text-sm rounded-sm mx-1">Python</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
        </div>
    );
}