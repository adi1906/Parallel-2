package com.utkarsh.core.dto;

import java.time.LocalDate;

public class UpdateUserDTO {

	    private int cuserid;
	    private String cuserName;
	    private String mobno;
	    private String cuserStat;
	    private String ccashier;
	    private String cteller;
	    private LocalDate frDate;
	    private LocalDate toDate;
	    private String frTime;
	    private String toTime;
	    private String etime;
	    private byte[] photo;
		public UpdateUserDTO() {
			super();
		}
		public UpdateUserDTO(int cuserid, String cuserName, String mobno, String cuserStat, String ccashier,
				String cteller, LocalDate frDate, LocalDate toDate, String frTime, String toTime, String etime,
				byte[] photo) {
			super();
			this.cuserid = cuserid;
			this.cuserName = cuserName;
			this.mobno = mobno;
			this.cuserStat = cuserStat;
			this.ccashier = ccashier;
			this.cteller = cteller;
			this.frDate = frDate;
			this.toDate = toDate;
			this.frTime = frTime;
			this.toTime = toTime;
			this.etime = etime;
			this.photo = photo;
		}
		public int getCuserid() {
			return cuserid;
		}
		public void setCuserid(int cuserid) {
			this.cuserid = cuserid;
		}
		public String getCuserName() {
			return cuserName;
		}
		public void setCuserName(String cuserName) {
			this.cuserName = cuserName;
		}
		public String getMobno() {
			return mobno;
		}
		public void setMobno(String mobno) {
			this.mobno = mobno;
		}
		public String getCuserStat() {
			return cuserStat;
		}
		public void setCuserStat(String cuserStat) {
			this.cuserStat = cuserStat;
		}
		public String getCcashier() {
			return ccashier;
		}
		public void setCcashier(String ccashier) {
			this.ccashier = ccashier;
		}
		public String getCteller() {
			return cteller;
		}
		public void setCteller(String cteller) {
			this.cteller = cteller;
		}
		public LocalDate getFrDate() {
			return frDate;
		}
		public void setFrDate(LocalDate frDate) {
			this.frDate = frDate;
		}
		public LocalDate getToDate() {
			return toDate;
		}
		public void setToDate(LocalDate toDate) {
			this.toDate = toDate;
		}
		public String getFrTime() {
			return frTime;
		}
		public void setFrTime(String frTime) {
			this.frTime = frTime;
		}
		public String getToTime() {
			return toTime;
		}
		public void setToTime(String toTime) {
			this.toTime = toTime;
		}
		public String getEtime() {
			return etime;
		}
		public void setEtime(String etime) {
			this.etime = etime;
		}
		public byte[] getPhoto() {
			return photo;
		}
		public void setPhoto(byte[] photo) {
			this.photo = photo;
		}
	    
	   
	    
}
