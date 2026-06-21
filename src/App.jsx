import Card from './components/Card';

const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://imgs.search.brave.com/43LJDyicWkvV10Q_Cf_cwMu3KsWPCQsf3AfF-5h2gsI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNzUv/MTk1LzQyOS9zbWFs/bC9uZXctZ29vZ2xl/LWxvZ28tcm91bmRl/ZC1zcXVhcmUtdHJh/bnNwYXJlbnQtYmFj/a2dyb3VuZC1mcmVl/LXBuZy5wbmc",
    name: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/vIXMhvwrO1IvlI6AQJuo5B3QGgHq-FwDpSg4OxlD_54/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL3RodW1icy82/MWZhZTJkMzk1ZTZj/YTAwMDQ3YjRmMTIu/cG5n",
    name: "Meta",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$60/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/KvkePuTrHTCF2cJEnwFbpPTy26zdZaawwZ5YREkpQKU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNzMv/OTUzLzAwMC9zbWFs/bC9hbWF6b24tcGF5/LWxvZ28tZnJlZS1w/bmcucG5n",
    name: "Amazon",
    datePosted: "1 week ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$50/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/G4fmcAaAootV6KfWEAS-LTVIEyfMC0tB3CXP9PU45Zs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAyMi8w/OS8xOC8xOC80MC9h/cHBsZS1sb2dvLTc0/NjM3OTVfNjQwLnBu/Zw",
    name: "Apple",
    datePosted: "10 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/tn43rlWqAx4e7F4-fhPLAXO6kG9xOVWDOTpamcdH0nE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93MC5w/ZWFrcHguY29tL3dh/bGxwYXBlci8xNTMv/NzE3L0hELXdhbGxw/YXBlci1uZXRmbGl4/LWJsYWNrLWxvZ28t/cmVkLXRodW1ibmFp/bC5qcGc",
    name: "Netflix",
    datePosted: "3 weeks ago",
    post: "Backend Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Remote, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/54A9v3olhWA1OkYoWTBFixd29EVtflt7o4hEmvJdPuE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjEv/NTE0LzgyNi9zbWFs/bC93aW5kb3dzLWJy/YW5kLXN5bWJvbC1s/b2dvLWRlc2lnbi1t/aWNyb3NvZnQtc29m/dHdhcmUtaWxsdXN0/cmF0aW9uLXdpdGgt/YmxhY2stYmFja2dy/b3VuZC1mcmVlLXZl/Y3Rvci5qcGc",
    name: "Microsoft",
    datePosted: "4 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$58/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/ZbYJ6dXO1dSTPpyklmfJvoSwbXlfsYK6lrw_ibVbtFY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/d29ybGR2ZWN0b3Js/b2dvLmNvbS9sb2dv/cy9udmlkaWEtaW1h/Z2UtbG9nby5zdmc",
    name: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/RXAr7jOeV6kDj-pMh1c5681vuigiImlEmp8El0UMK7g/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNjYv/MTE4LzU0NS9zbWFs/bC9hZG9iZS1sb2dv/LXN0YW5kYXJkLWlj/b24tYXBwLWxvZ28t/ZWRpdGFibGUtdHJh/bnNwYXJlbnQtYmFj/a2dyb3VuZC1wcmVt/aXVtLXNvY2lhbC1t/ZWRpYS1kZXNpZ24t/Zm9yLWRpZ2l0YWwt/ZG93bmxvYWQtZnJl/ZS1wbmcucG5n",
    name: "Adobe",
    datePosted: "8 days ago",
    post: "UI/UX Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/CV-CM1WI4UaD5g6jcirkER91pJiobvpLwe1WBkFQy64/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pMC53/cC5jb20vd3d3LmRh/Zm9udGZyZWUuaW8v/d3AtY29udGVudC91/cGxvYWRzLzIwMjQv/MTAvVWJlci1Mb2dv/LUZvbnQuanBnP3Jl/c2l6ZT03ODAsNTEx/JnNzbD0x",
    name: "Uber",
    datePosted: "1 month ago",
    post: "Data Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$65/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/Po9NkuP778gT-5xaxpqjwCT7brKALRARbI-7a56TF64/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/aWNvbnNjb3V0LmNv/bS9pY29uL2ZyZWUv/cG5nLTI1Ni9mcmVl/LWFpcmJuYi1sb2dv/LWljb24tc3ZnLWRv/d25sb2FkLXBuZy05/MzQzODU0LnBuZz9m/PXdlYnAmdz0xMjg",
    name: "Airbnb",
    datePosted: "2 months ago",
    post: "Frontend Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Remote, India"
  }
];
  return (  
      <div className='parent'>
       {jobOpenings.map(function(elem,idx){
          return 
          <div key={idx}>
            <Card company={elem.name} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} brandLogo={elem.brandLogo} datePosted={elem.datePosted} location={elem.location} />
          </div>
          
       })}
            
     </div>
    
  )
}

export default App
