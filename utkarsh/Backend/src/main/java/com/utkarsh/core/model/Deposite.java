package com.utkarsh.core.model;

import jakarta.persistence.Column;
import jakarta.persistence.Id;

public class Deposite {

	@Id
	@Column()
	private String accountno;
}
