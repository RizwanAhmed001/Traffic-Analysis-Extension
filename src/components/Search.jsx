import { useContext, useReducer, useRef } from "react";
import "./Search.css"; 
import { apiContext } from "../context/apiContext";
import { toast } from "react-toastify";

function Search() {
  // ✅ Get setDomain function from context
  const { setDomain } = useContext(apiContext);

  // ✅ useRef to directly access the input element (uncontrolled input)
  const domainStore = useRef();

  // ✅ Handle search submission
  function hansleStore(e) {
    const storeData = domainStore.current.value; // get input value

    // ✅ Validate empty input
    if (storeData === "") {
      toast.error("Please fill input...");
      return; // stop execution
    }

    // ✅ Validate if ".com" is included (basic check)
    if (!storeData.includes(".com")) {
      toast.error("Please search a valid site");
      return; // stop execution
    }

    // ✅ Set domain in context state
    setDomain(storeData);

    // ✅ Clear input after submission
    domainStore.current.value = "";
  }

  return (
    <div className="search-box">
      {/* ✅ Input field for domain name */}
      <input
        type="text"
        ref={domainStore}
        placeholder="Ex. github.com"
        className="search-input"
      />
      {/* ✅ Button triggers handleStore function */}
      <button onClick={hansleStore} className="search-btn">
        Submit
      </button>
    </div>
  );
}

export default Search;

