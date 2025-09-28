import { Bell, Dot, Search, ToggleRight } from "lucide-react"
import { useState } from "react"
import { NavLink } from "react-router-dom"

const HeaderClient = () => {

    const [openSearch, setOpenSearch] = useState(false);
    const [openNoti, setOpenNoti] = useState(false);

    const openSearchbar: any = () => {
        setOpenSearch(!openSearch)
    }

    const handleOpenNoti: any = () => {
        setOpenNoti(!openNoti)
    }

    return (
        <header className="px-3">
            {/* Logo */}
            <div className="flex justify-between items-center ">
                <div className="flex-1">
                    <p className="text-2xl font-semibold">Sports Dashboard</p>
                </div>

                {/* Features */}
                <div className="flex-1">
                    <ul className="flex justify-between items-center font-semibold text-[#797780] ">
                        <li className="flex-1 relative group text-center hover:text-[#3866ED] py-3 cursor-pointer">
                            <NavLink to={'/abnc'}>
                                Sports
                            </NavLink>


                            <Dot size={48} color="#3866ed" strokeWidth={3} className="absolute left-1/2 -translate-x-1/2 -top-6 opacity-0 group-hover:opacity-100" />
                        </li>

                        <li className="flex-1 text-center hover:bg-amber-100 hover:text-[#3866ED] py-3">Live Play</li>
                        <li className="flex-1 text-center hover:bg-amber-100 py-3">News</li>
                        <li className="flex-1 text-center hover:bg-amber-100 py-3">Statistics</li>
                        <li className="flex-1 text-center hover:bg-amber-100 py-3">Transfer</li>
                        <li className="flex-1 text-center hover:bg-amber-100 py-3">Competition</li>
                    </ul>
                </div>

                {/* Tools */}
                <div className="flex-1 flex justify-end items-center gap-10">
                    {/* Search bar */}
                    <div className="flex items-center gap-2">
                        <div className={openSearch === false ? "hidden transform" : ""}>
                            <form action="">
                                <input type="search" placeholder="Tìm kiếm..." className="border border-[#797780] outline-none rounded-2xl px-3 text-md" />
                            </form>
                        </div>

                        <div className="cursor-pointer " onClick={() => openSearchbar()}>
                            <Search />
                        </div>
                    </div>

                    {/* Noti */}
                    <div className="">
                        <div className="cursor-pointer" onClick={() => handleOpenNoti()}>
                            <Bell />
                        </div>

                        <div className={`absolute bg-[#EEEBFA] p-4 right-19 w-2xs h-100 top-12 rounded overflow-y-hidden ${openNoti === false ? `hidden` : ``} `}>
                            <div className="heading font-semibold text-center">
                                Thông báo
                            </div>

                            <div className="noti py-3">
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vero culpa dolor necessitatibus voluptatibus quis amet quaerat deleniti blanditiis ex sapiente, aliquid aut modi id doloremque impedit voluptates natus ad consequatur.
                                Ad possimus quos natus aliquam saepe qui repellendus ullam perspiciatis accusantium quidem recusandae quae obcaecati ex consectetur blanditiis non quaerat hic doloribus, pariatur soluta labore! Neque cumque accusantium mollitia repudiandae.
                                In aperiam impedit maiores culpa facere maxime quasi, quod dolorem quibusdam unde autem velit eius. Deleniti quis sapiente quidem recusandae esse, voluptatum dolore neque corporis? Ipsa quas modi reiciendis in.
                                Non hic, mollitia quisquam fugit magnam aspernatur incidunt unde et ipsa explicabo, officiis repudiandae at possimus ad minima odio, ea qui aliquid odit fuga blanditiis placeat. Tempora quis accusantium sunt.
                                Enim quas totam commodi, nam iusto nisi inventore eaque odit sapiente sunt neque laborum quis. Ex vero ratione distinctio voluptate quo quisquam obcaecati adipisci aut? Ex doloremque impedit blanditiis deserunt?
                            </div>
                        </div>
                    </div>

                    {/* Toggle mode */}
                    <div className="">
                        <ToggleRight />
                    </div>
                </div>
            </div>
        </header>
    )
}

export default HeaderClient