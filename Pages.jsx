function Header({count,show,open,setOpen}){return (<header id="site-header" className="fixed top-0 inset-x-0 z-40 transition-colors duration-surface-enter ease-surface-enter bg-surface/0">
      <div className="max-w-7xl mx-auto px-page-margin-desktop h-20 flex items-center justify-between gap-8">
        <a href="#home" className="flex items-center gap-3 group">
          <span className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3C7.5 3 4 6.8 4 11.5C4 16.2 7.5 21 12 21C16.5 21 20 16.2 20 11.5C20 6.8 16.5 3 12 3Z" stroke="currentColor" strokeWidth="1.6"></path>
              <path d="M12 7V17M12 12L15.5 9.5M12 14L8.5 11.5" stroke="#A7C957" strokeWidth="1.6" strokeLinecap="round"></path>
            </svg>
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-headline-sm text-primary leading-none">Healthy Chef</span>
            <span className="font-label text-label-sm text-on-surface-variant tracking-widest uppercase">Janakpuri</span>
          </div>
        </a>

        <nav onClick={()=>setOpen(false)} aria-label="Primary Navigation" className={"flex items-center gap-8"+(open?" open":"")}>
          <a href="#home" className="font-label text-label-lg text-primary border-primary pb-0.5">Home</a>
          <a href={menuLink("")} className="font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change">Menu</a>
          <a href="#about" className="font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change">About Us</a>
          <a href="#contact" className="font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-state-change">Contact</a>
        </nav><button id="toggle" onClick={()=>setOpen(!open)} aria-label="Navigation" aria-expanded={open}>☰</button>

        <div className="flex items-center gap-4">
          <button id="bag" onClick={show} aria-label="Open shopping bag" className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-pure-white border border-outline-variant/60 text-primary hover:bg-surface-container transition-colors duration-state-change"><svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.7"><path d="M4 7h16l1 14H3zM8 10V6a4 4 0 0 1 8 0v4"></path></svg><span id="count" className="absolute -top-1 -right-1 rounded-full bg-secondary text-primary text-label-sm px-1">{count}</span></button>
          <a href={menuLink("")} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-veg-indicator transition-colors duration-state-change">
            <span>Order Now</span>
          </a>
        </div>
      </div>
    </header>)}
function Homepage({add}){return (<main className="flex-1">
      
      <section id="home" className="relative pt-28 pb-section-lg bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-page-margin-desktop grid grid-cols-12 gap-12 items-center min-h-[760px]">
          <div className="col-span-6 flex flex-col gap-7 z-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pure-white border border-outline-variant/60 text-primary font-label text-label-md">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M2 9v6m3-9v12m0-6h14m0-6v12m3-9v6"></path></svg></span>
                <span>High Protein</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pure-white border border-outline-variant/60 text-primary font-label text-label-md">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M4 19Q1 4 21 3Q21 23 4 19L15 9"></path></svg></span>
                <span>Fresh Ingredients</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pure-white border border-outline-variant/60 text-primary font-label text-label-md">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M12 3v18m-6 0h12M3 6h18M5 6l-4 9q4 4 8 0L5 6m14 0-4 9q4 4 8 0z"></path></svg></span>
                <span>Balanced Nutrition</span>
              </span>
            </div>

            <h1 className="font-display text-display-lg text-primary text-balance"><span><b>Eat Clean.</b></span><span><b>Live Strong.</b></span></h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Discover a delicious balance of taste and nutrition. Fresh ingredients, protein-packed meals and wholesome flavors, crafted for your lifestyle.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <a href={menuLink("")} className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-veg-indicator transition-colors duration-state-change">
                <span>Explore Our Menu</span>
              </a>
              <a href={menuLink("")} className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-primary text-primary bg-transparent font-label text-label-lg hover:bg-primary/5 transition-colors duration-state-change">
                <span>Order Now</span>
              </a>
            </div>
          </div>

          
          <div className="col-span-6 relative flex items-center justify-center min-h-[580px]" data-parallax-stage="">
            
            <div className="w-[500px] h-[500px] rounded-full bg-surface-variant/35 absolute" aria-hidden="true"></div>

            
            <div className="relative z-20 w-[440px] h-[440px] rounded-full overflow-hidden shadow-2xl border-4 border-pure-white" data-parallax-layer="bowl">
              <img src={photo("01-1")} alt="Gourmet healthy food bowl with grilled chicken, quinoa, avocado, cherry tomatoes and fresh vegetables" className="w-full h-full object-cover" height="840" width="840" />
            </div>

            
            <div className="absolute top-6 right-6 z-30 w-28 h-28 rounded-full overflow-hidden shadow-lg border-2 border-pure-white" data-parallax-layer="ingredient-avocado">
              <img src={photo("01-0")} alt="Fresh sliced avocado" className="w-full h-full object-cover" height="840" width="840" />
            </div>

            
            <div className="absolute bottom-8 left-4 z-30 w-32 h-32 rounded-full overflow-hidden shadow-lg border-2 border-pure-white" data-parallax-layer="ingredient-tomatoes">
              <img src={photo("01-2")} alt="Cherry tomatoes and fresh spinach herbs" className="w-full h-full object-cover" height="840" width="840" />
            </div>

            
            <div className="absolute top-24 left-0 z-10 w-24 h-24 rounded-full overflow-hidden shadow-md border-2 border-pure-white" data-parallax-layer="ingredient-lemon">
              <img src={photo("01-3")} alt="Fresh lemon slice and crisp broccoli" className="w-full h-full object-cover" height="840" width="840" />
            </div>
          </div>
        </div>
      </section>

      
      <section aria-label="Restaurant Highlights" className="border-y border-outline-variant/60 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-page-margin-desktop py-5 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M12 20Q2 19 2 10Q12 11 12 20Q22 18 22 10Q12 11 12 20M8 11Q8 7 12 3Q16 7 16 11"></path></svg></span>
            <span className="font-label text-label-lg">Fresh Ingredients</span>
          </div>
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M14 2L4 14h7l-1 8 10-13h-7z"></path></svg></span>
            <span className="font-label text-label-lg">Protein-Focused Meals</span>
          </div>
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M4 2v7q3 5 6 0V2M7 2v20M19 22V2q-6 4-5 12h5"></path></svg></span>
            <span className="font-label text-label-lg">Vegetarian &amp; Non-Veg Options</span>
          </div>
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M5 13V4h14v9M3 13h18v3H3zM5 16v6m14-6v6"></path></svg></span>
            <span className="font-label text-label-lg">Dine-In</span>
          </div>
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M4 8h16l-2 13H6zM1 4l3 4m16 0 3-4M8 8l8-6"></path></svg></span>
            <span className="font-label text-label-lg">Takeaway</span>
          </div>
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M2 6h13v11H2zM15 9h4l3 5v3h-7M8 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0"></path></svg></span>
            <span className="font-label text-label-lg">Home Delivery</span>
          </div>
        </div>
      </section>

      
      <section className="py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-page-margin-desktop">
          <div className="flex items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-label text-label-md text-on-surface-variant uppercase tracking-widest mb-2">Explore by Craving</p>
              <h2 className="font-display text-display-md text-primary text-balance">Something Good for Every Craving.</h2>
            </div>
            <a href={menuLink("")} className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:underline">
              <span>Browse Full Menu</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M3 12h18m-8-8 8 8-8 8"></path></svg></span>
            </a>
          </div>

          <div className="grid grid-cols-5 gap-x-8 gap-y-10">
            <a href={menuLink("?category=Breakfast")} className="group flex flex-col items-center text-center gap-3.5">
              <div className="w-40 h-40 rounded-full overflow-hidden shadow-md border-2 border-pure-white group-hover:scale-105 transition-transform duration-state-change">
                <img src={photo("01-4")} alt="Healthy Breakfast" className="w-full h-full object-cover" height="840" width="840" />
              </div>
              <span className="font-title text-title-md text-primary">Healthy Breakfast</span>
            </a>

            <a href={menuLink("?category=High%20Protein%20Meals")} className="group flex flex-col items-center text-center gap-3.5">
              <div className="w-40 h-40 rounded-full overflow-hidden shadow-md border-2 border-pure-white group-hover:scale-105 transition-transform duration-state-change">
                <img src={photo("01-5")} alt="High Protein Meals" className="w-full h-full object-cover" height="840" width="840" />
              </div>
              <span className="font-title text-title-md text-primary">High Protein Meals</span>
            </a>

            <a href={menuLink("?category=Power%20Bowls")} className="group flex flex-col items-center text-center gap-3.5">
              <div className="w-40 h-40 rounded-full overflow-hidden shadow-md border-2 border-pure-white group-hover:scale-105 transition-transform duration-state-change">
                <img src={photo("01-6")} alt="Power Bowls" className="w-full h-full object-cover" height="840" width="840" />
              </div>
              <span className="font-title text-title-md text-primary">Power Bowls</span>
            </a>

            <a href={menuLink("?category=Salads")} className="group flex flex-col items-center text-center gap-3.5">
              <div className="w-40 h-40 rounded-full overflow-hidden shadow-md border-2 border-pure-white group-hover:scale-105 transition-transform duration-state-change">
                <img src={photo("01-7")} alt="Fresh Salads" className="w-full h-full object-cover" height="840" width="840" />
              </div>
              <span className="font-title text-title-md text-primary">Fresh Salads</span>
            </a>

            <a href={menuLink("?category=All%20Items")} className="group flex flex-col items-center text-center gap-3.5">
              <div className="w-40 h-40 rounded-full overflow-hidden shadow-md border-2 border-pure-white group-hover:scale-105 transition-transform duration-state-change">
                <img src={photo("01-8")} alt="Burgers" className="w-full h-full object-cover" height="840" width="840" />
              </div>
              <span className="font-title text-title-md text-primary">Burgers</span>
            </a>

            <a href={menuLink("?category=All%20Items")} className="group flex flex-col items-center text-center gap-3.5">
              <div className="w-40 h-40 rounded-full overflow-hidden shadow-md border-2 border-pure-white group-hover:scale-105 transition-transform duration-state-change">
                <img src={photo("01-9")} alt="Sandwiches and Wraps" className="w-full h-full object-cover" height="840" width="840" />
              </div>
              <span className="font-title text-title-md text-primary">Sandwiches &amp; Wraps</span>
            </a>

            <a href={menuLink("?category=All%20Items")} className="group flex flex-col items-center text-center gap-3.5">
              <div className="w-40 h-40 rounded-full overflow-hidden shadow-md border-2 border-pure-white group-hover:scale-105 transition-transform duration-state-change">
                <img src={photo("01-10")} alt="Pizza and Pasta" className="w-full h-full object-cover" height="840" width="840" />
              </div>
              <span className="font-title text-title-md text-primary">Pizza &amp; Pasta</span>
            </a>

            <a href={menuLink("?category=Beverages")} className="group flex flex-col items-center text-center gap-3.5">
              <div className="w-40 h-40 rounded-full overflow-hidden shadow-md border-2 border-pure-white group-hover:scale-105 transition-transform duration-state-change">
                <img src={photo("01-11")} alt="Smoothies and Juices" className="w-full h-full object-cover" height="840" width="840" />
              </div>
              <span className="font-title text-title-md text-primary">Smoothies &amp; Juices</span>
            </a>

            <a href={menuLink("?category=All%20Items")} className="group flex flex-col items-center text-center gap-3.5">
              <div className="w-40 h-40 rounded-full overflow-hidden shadow-md border-2 border-pure-white group-hover:scale-105 transition-transform duration-state-change">
                <img src={photo("01-12")} alt="Healthy Desserts" className="w-full h-full object-cover" height="840" width="840" />
              </div>
              <span className="font-title text-title-md text-primary">Healthy Desserts</span>
            </a>
          </div>
        </div>
      </section>

      
      <section className="py-section-lg bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-page-margin-desktop">
          <div className="flex items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-label text-label-md text-on-surface-variant uppercase tracking-widest mb-2">Kitchen Signatures</p>
              <h2 className="font-display text-display-md text-primary text-balance">Good Food. Better Fuel.</h2>
            </div>
            <a href={menuLink("")} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-primary text-primary font-label text-label-lg hover:bg-primary/5 transition-colors duration-state-change">
              <span>View Full Menu</span>
            </a>
          </div>

          
          <div className="grid grid-cols-12 gap-8">
            
            <article className="col-span-6 bg-pure-white rounded-md overflow-hidden border border-outline-variant/40 flex flex-col" data-name="Grilled Chicken Breast Meal" data-category="High Protein Meals" data-diet="non-veg">
              <div className="h-80 overflow-hidden">
                <img src={photo("01-5")} alt="Grilled Chicken Breast Meal" className="w-full h-full object-cover" data-image="01-5" height="840" width="840" />
              </div>
              <div className="p-7 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-4 h-4 border-2 border-non-veg-indicator flex items-center justify-center rounded-none" title="Non-Vegetarian">
                        <span className="w-2 h-2 rounded-full bg-non-veg-indicator"></span>
                      </span>
                      <h3 className="font-headline text-headline-md text-primary">Grilled Chicken Breast Meal</h3>
                    </div>
                    <span className="font-title text-title-lg text-primary tabular-nums">₹429</span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">Herb-marinated chicken breast grilled to perfection with roasted seasonal vegetables and quinoa.</p>
                </div>
                <div className="pt-4 border-t border-outline-variant/40 flex items-center justify-between gap-4">
                  <span className="font-stat text-stat-bold text-primary tabular-nums">Non-Vegetarian</span>
                  <AddButton id="grilled-chicken-breast-meal" add={add} />
                </div>
              </div>
            </article>

            
            <article className="col-span-6 bg-pure-white rounded-md overflow-hidden border border-outline-variant/40 flex flex-col" data-name="Lean Chicken Quinoa Bowl" data-category="Power Bowls" data-diet="non-veg">
              <div className="h-80 overflow-hidden">
                <img src={photo("01-6")} alt="Lean Chicken Quinoa Bowl" className="w-full h-full object-cover" data-image="01-6" height="840" width="840" />
              </div>
              <div className="p-7 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-4 h-4 border-2 border-non-veg-indicator flex items-center justify-center rounded-none" title="Non-Vegetarian">
                        <span className="w-2 h-2 rounded-full bg-non-veg-indicator"></span>
                      </span>
                      <h3 className="font-headline text-headline-md text-primary">Lean Chicken Quinoa Bowl</h3>
                    </div>
                    <span className="font-title text-title-lg text-primary tabular-nums">₹399</span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">Tender lean chicken over tri-color quinoa, cucumber ribbons, cherry tomatoes, and citrus dressing.</p>
                </div>
                <div className="pt-4 border-t border-outline-variant/40 flex items-center justify-between gap-4">
                  <span className="font-stat text-stat-bold text-primary tabular-nums">Non-Vegetarian</span>
                  <AddButton id="lean-chicken-quinoa-bowl" add={add} />
                </div>
              </div>
            </article>

            
            <article className="col-span-4 bg-pure-white rounded-md overflow-hidden border border-outline-variant/40 flex flex-col" data-name="Avocado Paneer Nourish Bowl" data-category="Power Bowls" data-diet="veg">
              <div className="h-56 overflow-hidden">
                <img src={photo("01-13")} alt="Avocado Paneer Nourish Bowl" className="w-full h-full object-cover" data-image="01-13" height="840" width="840" />
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 border-2 border-veg-indicator flex items-center justify-center" title="Vegetarian">
                        <span className="w-1.5 h-1.5 rounded-full bg-veg-indicator"></span>
                      </span>
                      <h3 className="font-title text-title-lg text-primary">Avocado Paneer Nourish Bowl</h3>
                    </div>
                    <span className="font-title text-title-md text-primary tabular-nums">₹459</span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">Char-grilled paneer, creamy avocado fan, roasted sweet potato, and fresh baby greens.</p>
                </div>
                <div className="pt-3 border-t border-outline-variant/40 flex items-center justify-between gap-2">
                  <span className="font-stat text-stat-bold text-primary tabular-nums">Vegetarian</span>
                  <AddButton id="avocado-paneer-nourish-bowl" add={add} />
                </div>
              </div>
            </article>

            
            <article className="col-span-4 bg-pure-white rounded-md overflow-hidden border border-outline-variant/40 flex flex-col" data-name="Grilled Cottage Cheese Meal" data-category="High Protein Meals" data-diet="veg">
              <div className="h-56 overflow-hidden">
                <img src={photo("01-14")} alt="Grilled Cottage Cheese Meal" className="w-full h-full object-cover" data-image="01-14" height="840" width="840" />
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 border-2 border-veg-indicator flex items-center justify-center" title="Vegetarian">
                        <span className="w-1.5 h-1.5 rounded-full bg-veg-indicator"></span>
                      </span>
                      <h3 className="font-title text-title-lg text-primary">Grilled Cottage Cheese Meal</h3>
                    </div>
                    <span className="font-title text-title-md text-primary tabular-nums">₹439</span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">Seared cottage cheese steaks with herb chimichurri and sauteed bell peppers.</p>
                </div>
                <div className="pt-3 border-t border-outline-variant/40 flex items-center justify-between gap-2">
                  <span className="font-stat text-stat-bold text-primary tabular-nums">Vegetarian</span>
                  <AddButton id="grilled-cottage-cheese-meal" add={add} />
                </div>
              </div>
            </article>

            
            <article className="col-span-4 bg-pure-white rounded-md overflow-hidden border border-outline-variant/40 flex flex-col" data-name="Jumbo Meal" data-category="High Protein Meals" data-diet="non-veg">
              <div className="h-56 overflow-hidden">
                <img src={photo("01-15")} alt="Jumbo Meal" className="w-full h-full object-cover" data-image="01-15" height="840" width="840" />
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 border-2 border-non-veg-indicator flex items-center justify-center" title="Non-Vegetarian">
                        <span className="w-1.5 h-1.5 rounded-full bg-non-veg-indicator"></span>
                      </span>
                      <h3 className="font-title text-title-lg text-primary">Jumbo Meal</h3>
                    </div>
                    <span className="font-title text-title-md text-primary tabular-nums">₹569</span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">Double grilled chicken breast, sweet potato mash, steamed broccoli, and fresh greens.</p>
                </div>
                <div className="pt-3 border-t border-outline-variant/40 flex items-center justify-between gap-2">
                  <span className="font-stat text-stat-bold text-primary tabular-nums">Non-Vegetarian</span>
                  <AddButton id="jumbo-meal" add={add} />
                </div>
              </div>
            </article>

            
            <article className="col-span-4 bg-pure-white rounded-md overflow-hidden border border-outline-variant/40 flex flex-col" data-name="Avocado Toast" data-category="Breakfast" data-diet="non-veg">
              <div className="h-56 overflow-hidden">
                <img src={photo("01-16")} alt="Avocado Toast" className="w-full h-full object-cover" data-image="01-16" height="840" width="840" />
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 border-2 border-non-veg-indicator flex items-center justify-center" title="Vegetarian">
                        <span className="w-1.5 h-1.5 rounded-full bg-non-veg-indicator"></span>
                      </span>
                      <h3 className="font-title text-title-lg text-primary">Avocado Toast</h3>
                    </div>
                    <span className="font-title text-title-md text-primary tabular-nums">₹379</span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">Artisanal sourdough topped with smashed avocado, poached egg, and toasted sesame seeds.</p>
                </div>
                <div className="pt-3 border-t border-outline-variant/40 flex items-center justify-between gap-2">
                  <span className="font-stat text-stat-bold text-primary tabular-nums">Non-Vegetarian</span>
                  <AddButton id="avocado-toast" add={add} />
                </div>
              </div>
            </article>

            
            <article className="col-span-4 bg-pure-white rounded-md overflow-hidden border border-outline-variant/40 flex flex-col" data-name="Hummus Harvest Bowl" data-category="Power Bowls" data-diet="veg">
              <div className="h-56 overflow-hidden">
                <img src={photo("01-17")} alt="Hummus Harvest Bowl" className="w-full h-full object-cover" data-image="01-17" height="840" width="840" />
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 border-2 border-veg-indicator flex items-center justify-center" title="Vegetarian">
                        <span className="w-1.5 h-1.5 rounded-full bg-veg-indicator"></span>
                      </span>
                      <h3 className="font-title text-title-lg text-primary">Hummus Harvest Bowl</h3>
                    </div>
                    <span className="font-title text-title-md text-primary tabular-nums">₹399</span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">Creamy whipped hummus, roasted chickpeas, charred zucchini, and warm pita.</p>
                </div>
                <div className="pt-3 border-t border-outline-variant/40 flex items-center justify-between gap-2">
                  <span className="font-stat text-stat-bold text-primary tabular-nums">Vegetarian</span>
                  <AddButton id="hummus-harvest-bowl" add={add} />
                </div>
              </div>
            </article>

            
            <article className="col-span-4 bg-pure-white rounded-md overflow-hidden border border-outline-variant/40 flex flex-col" data-name="Mediterranean Power Bowl" data-category="Power Bowls" data-diet="veg">
              <div className="h-56 overflow-hidden">
                <img src={photo("01-18")} alt="Mediterranean Power Bowl" className="w-full h-full object-cover" data-image="01-18" height="840" width="840" />
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 border-2 border-veg-indicator flex items-center justify-center" title="Vegetarian">
                        <span className="w-1.5 h-1.5 rounded-full bg-veg-indicator"></span>
                      </span>
                      <h3 className="font-title text-title-lg text-primary">Mediterranean Power Bowl</h3>
                    </div>
                    <span className="font-title text-title-md text-primary tabular-nums">₹399</span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">Herb falafel, feta, cucumber, kalamata olives, quinoa, and lemon tahini drizzle.</p>
                </div>
                <div className="pt-3 border-t border-outline-variant/40 flex items-center justify-between gap-2">
                  <span className="font-stat text-stat-bold text-primary tabular-nums">Vegetarian</span>
                  <AddButton id="mediterranean-power-bowl" add={add} />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      
      <section className="py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-page-margin-desktop">
          <div className="max-w-2xl mb-14">
            <p className="font-label text-label-md text-on-surface-variant uppercase tracking-widest mb-2">How We Serve You</p>
            <h2 className="font-display text-display-md text-primary text-balance">Healthy Food. Your Way.</h2>
          </div>

          <div className="grid grid-cols-3 gap-10 items-stretch">
            <article className="flex flex-col gap-5">
              <div className="h-72 rounded-md overflow-hidden">
                <img src={photo("01-19")} alt="Healthy Chef Dine-In Environment" className="w-full h-full object-cover" height="840" width="840" />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M4 2v7q3 5 6 0V2M7 2v20M19 22V2q-6 4-5 12h5"></path></svg></span>
                  <h3 className="font-title text-title-lg tracking-wider">DINE-IN</h3>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">Enjoy freshly prepared healthy meals in a comfortable restaurant environment.</p>
              </div>
            </article>

            <article className="flex flex-col gap-5">
              <div className="h-72 rounded-md overflow-hidden">
                <img src={photo("01-20")} alt="Healthy Chef Takeaway Packaging" className="w-full h-full object-cover" height="840" width="840" />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M4 8h16l-2 13H6zM1 4l3 4m16 0 3-4M8 8l8-6"></path></svg></span>
                  <h3 className="font-title text-title-lg tracking-wider">TAKEAWAY</h3>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">Order your favorite meal and collect it directly from the restaurant.</p>
              </div>
            </article>

            <article className="flex flex-col gap-5">
              <div className="h-72 rounded-md overflow-hidden">
                <img src={photo("01-18")} alt="Healthy Chef Home Delivery" className="w-full h-full object-cover" height="840" width="840" />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M2 6h13v11H2zM15 9h4l3 5v3h-7M8 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0"></path></svg></span>
                  <h3 className="font-title text-title-lg tracking-wider">HOME DELIVERY</h3>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">Explore the menu and request food delivery through WhatsApp.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      
      <section id="about" className="py-section-lg bg-surface-container">
        <div className="max-w-7xl mx-auto px-page-margin-desktop grid grid-cols-12 gap-14 items-center">
          <div className="col-span-6 h-[520px] rounded-md overflow-hidden shadow-lg">
            <img src={photo("01-21")} alt="Fresh meal preparation in the Healthy Chef kitchen" className="w-full h-full object-cover" height="840" width="840" />
          </div>
          <div className="col-span-6 flex flex-col gap-6">
            <p className="font-label text-label-md text-on-surface-variant uppercase tracking-widest">Our Philosophy — Health, Taste &amp; Nutrition</p>
            <h2 className="font-display text-display-md text-primary text-balance"><span>Healthy Doesn’t Have</span> <span>to Mean Boring.</span></h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              At Healthy Chef in Janakpuri, every dish is built around real, whole ingredients, balanced macronutrients, and vibrant culinary flavor. Whether you are fueling a workout, picking up lunch between meetings, or dining with family, we craft meals that nourish without compromise.
            </p>
            <div className="pt-2">
              <a href={menuLink("")} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-veg-indicator transition-colors duration-state-change">
                <span>Explore Menu</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-page-margin-desktop">
          <div className="mb-12">
            <p className="font-label text-label-md text-on-surface-variant uppercase tracking-widest mb-2">Concept &amp; Culinary Atmosphere</p>
            <h2 className="font-headline text-headline-lg text-primary">Inside Healthy Chef</h2>
          </div>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-5 h-96 rounded-md overflow-hidden">
              <img src={photo("01-19")} alt="Sunlit organic dining atmosphere" className="w-full h-full object-cover" height="840" width="840" />
            </div>
            <div className="col-span-4 flex flex-col gap-6">
              <div className="h-44 rounded-md overflow-hidden">
                <img src={photo("01-1")} alt="Signature power bowl" className="w-full h-full object-cover" height="840" width="840" />
              </div>
              <div className="h-44 rounded-md overflow-hidden">
                <img src={photo("01-11")} alt="Fresh smoothies and juices" className="w-full h-full object-cover" height="840" width="840" />
              </div>
            </div>
            <div className="col-span-3 h-96 rounded-md overflow-hidden">
              <img src={photo("01-16")} alt="Artisanal avocado toast" className="w-full h-full object-cover" height="840" width="840" />
            </div>
          </div>
        </div>
      </section>

      
      <section id="contact" className="py-section-lg bg-surface-container-low border-t border-outline-variant/40">
        <div className="max-w-7xl mx-auto px-page-margin-desktop grid grid-cols-12 gap-12 items-center">
          <div className="col-span-5 flex flex-col gap-5">
            <p className="font-label text-label-md text-on-surface-variant uppercase tracking-widest">Visit Us</p>
            <h2 className="font-headline text-headline-lg text-primary">Healthy Chef — Janakpuri</h2>
            <div className="flex flex-col gap-3 text-body-md text-on-surface-variant">
              <p className="font-body text-body-md">C2B/65A, Block C2B, Janakpuri, New Delhi, Delhi 110058, India.</p>
              <p className="font-title text-title-md text-primary tabular-nums">Phone: <a href="tel:+919911666326">+91 9911666326</a></p>
              <p className="font-body text-body-sm">Opening hours confirmed directly with restaurant.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="https://www.google.com/maps/dir/?api=1&amp;destination=Healthy%20Chef%2C%20C2B%2F65A%2C%20Block%20C2B%2C%20Janakpuri%2C%20New%20Delhi%20110058" target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-veg-indicator transition-colors duration-state-change">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M12 1l11 11-11 11L1 12zM8 15v-4h8m-3-3 3 3-3 3"></path></svg></span>
                <span>Get Directions</span>
              </a>
              <a href="tel:+919911666326" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary text-primary font-label text-label-md hover:bg-primary/5 transition-colors duration-state-change">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M3 3h5l2 5-3 3 6 6 3-3 5 2v5Q4 21 3 3z"></path></svg></span>
                <span>Call Now</span>
              </a>
              <a href="https://wa.me/919911666326" target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-on-secondary font-label text-label-md hover:opacity-90 transition-opacity duration-state-change">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M3 3h18v14H9l-6 5zM7 8h10M7 12h7"></path></svg></span>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="col-span-7 h-80 rounded-md bg-surface-container border border-outline-variant/60 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#173D2B_1px,transparent_1px)] [background-size:24px_24px]"></div>
            <div className="relative z-10 bg-pure-white px-7 py-5 rounded-md shadow-md border border-outline-variant/50 flex items-center gap-4">
              <span className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M12 22Q-4 3 12 2Q28 3 12 22M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0"></path></svg></span>
              </span>
              <div>
                <p className="font-title text-title-md text-primary">Healthy Chef — Janakpuri</p>
                <p className="font-body text-body-sm text-on-surface-variant">Block C2B, Janakpuri, New Delhi 110058</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-section-lg bg-primary text-on-primary relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-page-margin-desktop text-center flex flex-col items-center gap-6 relative z-10">
          <h2 className="font-display text-display-md text-on-primary text-balance">Your Next Healthy Meal Starts Here.</h2>
          <p className="font-body text-body-lg text-primary-container max-w-prose">Explore our delicious menu and order your favorites directly.</p>
          <div className="flex items-center gap-4 pt-2">
            <a href={menuLink("")} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change">
              <span>Order Now</span>
            </a>
            <a href="https://wa.me/919911666326" target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-pure-white/40 text-pure-white font-label text-label-lg hover:bg-pure-white/10 transition-colors duration-state-change">
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </main>)}
function Footer(){return (<footer className="bg-primary text-on-primary border-t border-pure-white/15">
      <div className="max-w-7xl mx-auto px-page-margin-desktop py-14 grid grid-cols-12 gap-10">
        <div className="col-span-5 flex flex-col gap-3">
          <span className="font-headline text-headline-md text-pure-white">Healthy Chef</span>
          <p className="font-label text-label-lg text-secondary">Health. Taste. Nutrition.</p>
          <p className="font-body text-body-sm text-primary-container/80 max-w-sm">
            Orders are fulfilled directly by Healthy Chef via WhatsApp. Customer details are used solely for order preparation and delivery.
          </p>
        </div>

        <div className="col-span-3 flex flex-col gap-2.5">
          <p className="font-label text-label-md text-secondary uppercase tracking-wider mb-1">Navigate</p>
          <a href="#home" className="font-body text-body-md text-primary-container hover:text-pure-white">Home</a>
          <a href={menuLink("")} className="font-body text-body-md text-primary-container hover:text-pure-white">Menu</a>
          <a href="#about" className="font-body text-body-md text-primary-container hover:text-pure-white">About</a>
          <a href="#contact" className="font-body text-body-md text-primary-container hover:text-pure-white">Contact</a>
        </div>

        <div className="col-span-4 flex flex-col gap-2.5">
          <p className="font-label text-label-md text-secondary uppercase tracking-wider mb-1">Janakpuri Kitchen</p>
          <p className="font-body text-body-sm text-primary-container">C2B/65A, Block C2B, Janakpuri, New Delhi 110058</p>
          <p className="font-body text-body-sm text-primary-container tabular-nums">Phone &amp; WhatsApp: <a href="tel:+919911666326">+91 9911666326</a></p>
          <p className="font-body text-body-sm text-primary-container">Email: <a href="mailto:healthychef.janakpuri@gmail.com">healthychef.janakpuri@gmail.com</a></p>
          
        </div>
      </div>
    </footer>)}
function Menu({add}){
 const [search,setSearch]=useState('')
 const [diet,setDiet]=useState('')
 const [cat,setCat]=useState(()=>{const c=new URLSearchParams((single?location.hash:location.search).split('?')[1]).get('category');return items.some(i=>i.category===c)?c:''})
 function active(f){return f==='all'?!cat&&!diet:f===diet||f===cat}
 function choose(f){
 if(f==='all'){setCat('');setDiet('');setSearch('')}
 else if(['veg','non-veg'].includes(f))setDiet(diet===f?'':f)
 else setCat(cat===f?'':f)
 }
 const visible=items.filter(i=>(!cat||i.category===cat)&&(!diet||i.vegetarian===(diet==='veg'))&&(i.name+' '+i.description).toLowerCase().includes(search.trim().toLowerCase()))
 return (<main id="menu" className="flex-1 py-section-sm">
      <div className="max-w-7xl mx-auto px-page-margin-desktop">
        
        <div className="flex items-end justify-between gap-8 mb-10">
          <div>
            <p className="font-label text-label-md text-on-surface-variant uppercase tracking-widest mb-2">Healthy Chef Menu</p>
            <h1 className="font-display text-display-lg text-primary">Find Your Fuel.</h1>
            <p className="font-body text-body-lg text-on-surface-variant mt-2">Fresh flavors. Wholesome ingredients. Something delicious for every appetite.</p>
          </div>

          <label className="w-96 shrink-0">
            <span className="sr-only">Search food</span>
            <div className="relative flex items-center">
              <span className="absolute left-4 text-on-surface-variant pointer-events-none" aria-hidden="true">
                <span className="material-symbols-outlined text-title-md"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l7 7"></path></svg></span>
              </span>
              <input id="menu-search" value={search} onChange={e=>setSearch(e.target.value)} type="search" placeholder="Search dishes, bowls, protein..." className="w-full pl-11 pr-4 py-3 rounded-full bg-pure-white border border-outline-variant text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
            </div>
          </label>
        </div>

        
        <div className="flex flex-wrap items-center gap-3 pb-8 border-b border-outline-variant/50 mb-10" id="category-filters">
          <button type="button" data-filter="all" aria-pressed={active("all")} onClick={()=>choose("all")} className="filter-chip px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md transition-colors duration-state-change">All Items</button>
          <button type="button" data-filter="veg" aria-pressed={active("veg")} onClick={()=>choose("veg")} className="filter-chip px-5 py-2.5 rounded-full border border-outline-variant bg-pure-white text-on-surface font-label text-label-md hover:border-primary transition-colors duration-state-change">Vegetarian</button>
          <button type="button" data-filter="non-veg" aria-pressed={active("non-veg")} onClick={()=>choose("non-veg")} className="filter-chip px-5 py-2.5 rounded-full border border-outline-variant bg-pure-white text-on-surface font-label text-label-md hover:border-primary transition-colors duration-state-change">Non-Vegetarian</button>
          <button type="button" data-filter="High Protein Meals" aria-pressed={active("High Protein Meals")} onClick={()=>choose("High Protein Meals")} className="filter-chip px-5 py-2.5 rounded-full border border-outline-variant bg-pure-white text-on-surface font-label text-label-md hover:border-primary transition-colors duration-state-change">High Protein Meals</button>
          <button type="button" data-filter="Power Bowls" aria-pressed={active("Power Bowls")} onClick={()=>choose("Power Bowls")} className="filter-chip px-5 py-2.5 rounded-full border border-outline-variant bg-pure-white text-on-surface font-label text-label-md hover:border-primary transition-colors duration-state-change">Power Bowls</button>
          <button type="button" data-filter="Breakfast" aria-pressed={active("Breakfast")} onClick={()=>choose("Breakfast")} className="filter-chip px-5 py-2.5 rounded-full border border-outline-variant bg-pure-white text-on-surface font-label text-label-md hover:border-primary transition-colors duration-state-change">Breakfast</button>
          <button type="button" data-filter="Salads" aria-pressed={active("Salads")} onClick={()=>choose("Salads")} className="filter-chip px-5 py-2.5 rounded-full border border-outline-variant bg-pure-white text-on-surface font-label text-label-md hover:border-primary transition-colors duration-state-change">Salads</button>
          <button type="button" data-filter="Beverages" aria-pressed={active("Beverages")} onClick={()=>choose("Beverages")} className="filter-chip px-5 py-2.5 rounded-full border border-outline-variant bg-pure-white text-on-surface font-label text-label-md hover:border-primary transition-colors duration-state-change">Beverages</button>
        </div>

        
        <div id="menu-grid" className="grid grid-cols-3 gap-8">{visible.map(i=><Dish key={i.id} item={i} add={add}/>)}</div><p id="emptyResults" hidden={visible.length>0}>No matching dishes. Try another filter or search.</p>
      </div>
    </main>)
}