package com.utkarsh.core.dto;

import java.util.List;

import com.utkarsh.core.model.CityMaster;
import com.utkarsh.core.model.CountryMaster;
import com.utkarsh.core.model.DistrictMaster;
import com.utkarsh.core.model.StateMaster;
import com.utkarsh.core.model.TalukaMaster;
import com.utkarsh.core.model.WardMaster;

public class AddressDto {

	private List<CountryMaster> countryMaster;
	private List<StateMaster> stateMaster;
	private List<DistrictMaster> districtMaster;
	private List<CityMaster> cityMaster;
	private List<TalukaMaster> talukaMaster;
	private List<WardMaster> wardMaster;
	
	public AddressDto() {
		super();
	}

	public AddressDto(List<CountryMaster> countryMaster, List<StateMaster> stateMaster,
			List<DistrictMaster> districtMaster, List<CityMaster> cityMaster, List<TalukaMaster> talukaMaster,
			List<WardMaster> wardMaster) {
		super();
		this.countryMaster = countryMaster;
		this.stateMaster = stateMaster;
		this.districtMaster = districtMaster;
		this.cityMaster = cityMaster;
		this.talukaMaster = talukaMaster;
		this.wardMaster = wardMaster;
	}

	public List<CountryMaster> getCountryMaster() {
		return countryMaster;
	}

	public void setCountryMaster(List<CountryMaster> countryMaster) {
		this.countryMaster = countryMaster;
	}

	public List<StateMaster> getStateMaster() {
		return stateMaster;
	}

	public void setStateMaster(List<StateMaster> stateMaster) {
		this.stateMaster = stateMaster;
	}

	public List<DistrictMaster> getDistrictMaster() {
		return districtMaster;
	}

	public void setDistrictMaster(List<DistrictMaster> districtMaster) {
		this.districtMaster = districtMaster;
	}

	public List<CityMaster> getCityMaster() {
		return cityMaster;
	}

	public void setCityMaster(List<CityMaster> cityMaster) {
		this.cityMaster = cityMaster;
	}

	public List<TalukaMaster> getTalukaMaster() {
		return talukaMaster;
	}

	public void setTalukaMaster(List<TalukaMaster> talukaMaster) {
		this.talukaMaster = talukaMaster;
	}

	public List<WardMaster> getWardMaster() {
		return wardMaster;
	}

	public void setWardMaster(List<WardMaster> wardMaster) {
		this.wardMaster = wardMaster;
	}
	
	
	
	
}
