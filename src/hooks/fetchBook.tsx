import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { generateDate, getValidDayParam, getValidMonthParam } from "../utils/generateDate";
import { validateGeneratedDate, validEvent } from "../utils/validateGeneration";
import { useFilterContext } from "./filterContext";
import { ReducerActionType } from "./filterReducer";

